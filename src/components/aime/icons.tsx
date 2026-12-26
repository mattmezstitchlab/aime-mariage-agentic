import {
  CalendarDays,
  Users,
  LayoutGrid,
  Wallet,
  PiggyBank,
  Store,
  FileText,
  Truck,
  Music,
  Mail,
  Camera,
  Shield,
} from "lucide-react";
import type { DomainId } from "@/lib/wedding/types";

export const DOMAIN_ICON: Record<DomainId, typeof Users> = {
  calendrier: CalendarDays,
  invites: Users,
  tables: LayoutGrid,
  budget: Wallet,
  cagnotte: PiggyBank,
  prestataires: Store,
  contrats: FileText,
  logistique: Truck,
  musique: Music,
  messages: Mail,
  souvenirs: Camera,
  securite: Shield,
};
