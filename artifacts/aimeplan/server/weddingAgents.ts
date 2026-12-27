import { z } from "zod";
import { ENV } from "./_core/env";
import { listLLMModels } from "./_core/llm";

export const weddingSnapshotSchema = z.object({
  couple: z.string().trim().min(1).max(120), date: z.string().trim().min(1).max(120), place: z.string().trim().min(1).max(180),
  guests: z.number().int().min(0).max(5000), budget: z.number().min(0).max(100_000_000), note: z.string().max(1600),
  expenses: z.array(z.object({ name: z.string().max(100), planned: z.number().min(0).max(100_000_000), committed: z.number().min(0).max(100_000_000), note: z.string().max(240) })).max(30),
  tasks: z.array(z.object({ title: z.string().max(160), category: z.string().max(80), due: z.string().max(80), owner: z.string().max(80), done: z.boolean() })).max(80),
  decisions: z.array(z.object({ title: z.string().max(160), category: z.string().max(80), date: z.string().max(80), status: z.enum(["Validée", "À trancher"]), context: z.string().max(500), options: z.string().max(300) })).max(60),
});
type Snapshot = z.infer<typeof weddingSnapshotSchema>;
const agentSchema = z.object({name:z.enum(["Budget","Planning","Décisions","Mémoire"]),finding:z.string().min(1).max(500),evidence:z.string().min(1).max(300),suggestion:z.string().min(1).max(400)});
const coordinatorSchema=z.object({summary:z.string().min(1).max(500),nextActions:z.array(z.object({title:z.string().min(1).max(160),reason:z.string().min(1).max(300),agent:z.enum(["Budget","Planning","Décisions","Mémoire"])})).max(3)});
const MODEL="gpt-6-luna";
const currency=(n:number)=>new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);

export function runSpecialists(s:Snapshot){
 const planned=s.expenses.reduce((n,x)=>n+x.planned,0),committed=s.expenses.reduce((n,x)=>n+x.committed,0),pendingTasks=s.tasks.filter(x=>!x.done),pending=s.decisions.filter(x=>x.status==="À trancher");
 const mobility=/mobilit[eé]|accessible|fauteuil|PMR/i.test(s.note);
 return [
  {name:"Budget" as const,finding:planned>s.budget?"Le prévisionnel dépasse l’enveloppe indiquée.":"Le prévisionnel reste dans l’enveloppe indiquée.",evidence:`Prévu ${currency(planned)} sur ${currency(s.budget)} · ${currency(committed)} engagés.`,suggestion:planned>s.budget?"Revoir les postes estimatifs avant tout nouvel engagement.":"Comparer les prochains devis au reste prévisionnel."},
  {name:"Planning" as const,finding:`${pendingTasks.length} tâche${pendingTasks.length>1?"s":""} reste${pendingTasks.length>1?"nt":""} à faire.`,evidence:pendingTasks.slice(0,3).map(x=>`${x.title} (${x.due})`).join(" ; ")||"Toutes les tâches listées sont terminées.",suggestion:pendingTasks.length?"Confirmer les responsables et les échéances des prochaines tâches ouvertes.":"Vérifier que le plan couvre les étapes restant avant le jour J."},
  {name:"Décisions" as const,finding:`${pending.length} décision${pending.length>1?"s":""} reste${pending.length>1?"nt":""} à trancher.`,evidence:pending.slice(0,3).map(x=>`${x.title} · ${x.date}`).join(" ; ")||"Aucune décision en attente dans le journal.",suggestion:pending.length?"Traiter d’abord les choix liés à un devis ou à une échéance proche.":"Consigner les nouveaux arbitrages dans le journal."},
  {name:"Mémoire" as const,finding:mobility?"La mémoire mentionne un besoin d’accessibilité à préserver.":"La mémoire du projet est disponible comme repère pour les suggestions.",evidence:`${s.couple} · ${s.date} · ${s.place} · ${s.guests} invités. ${s.note.slice(0,180)}`,suggestion:mobility?"Inclure explicitement l’accessibilité et une solution de repli dans les échanges avec le lieu.":"Comparer les arbitrages proposés à la vision du mariage avant validation."},
 ];
}

export async function runWeddingFleet(snapshot:Snapshot){
 const agents=runSpecialists(snapshot);
 const modelList=await listLLMModels();
 if(!modelList.data.some(m=>m.id===MODEL))throw new Error("MODEL_UNAVAILABLE");
 if(!ENV.forgeApiUrl||!ENV.forgeApiKey)throw new Error("AI_SERVICE_UNAVAILABLE");
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25_000);
 let response:Response;
 try{response=await fetch(`${ENV.forgeApiUrl.replace(/\/$/,"")}/v1/chat/completions`,{method:"POST",redirect:"error",signal:controller.signal,headers:{"content-type":"application/json",authorization:`Bearer ${ENV.forgeApiKey}`},body:JSON.stringify({model:MODEL,max_tokens:600,response_format:{type:"json_object"},messages:[{role:"system",content:"Tu es le coordinateur de l’équipe AIME. À partir des quatre constats vérifiables des spécialistes, donne un résumé bref et jusqu’à trois prochaines actions ordonnées. Ne modifie aucun projet, n’invente aucun fait ou échéance. Retourne uniquement un objet JSON avec summary et nextActions: [{title, reason, agent}]."},{role:"user",content:JSON.stringify({couple:snapshot.couple,date:snapshot.date,findings:agents})}]})});}catch{throw new Error("AI_REQUEST_FAILED");}finally{clearTimeout(timeout);}
 if(!response.ok)throw new Error("AI_REQUEST_FAILED");
 const raw=await response.text();if(raw.length>50_000)throw new Error("AI_INVALID_RESPONSE");
 let envelope:unknown;try{envelope=JSON.parse(raw);}catch{throw new Error("AI_INVALID_RESPONSE");}
 const content=(envelope as {choices?:{message?:{content?:unknown}}[]})?.choices?.[0]?.message?.content;
 if(typeof content!=="string"||!content.trim())throw new Error("AI_INVALID_RESPONSE");
 let parsed:unknown;try{parsed=JSON.parse(content);}catch{throw new Error("AI_INVALID_RESPONSE");}
 const coordinated=coordinatorSchema.safeParse(parsed);if(!coordinated.success)throw new Error("AI_INVALID_RESPONSE");
 return {summary:coordinated.data.summary,agents,nextActions:coordinated.data.nextActions};
}
