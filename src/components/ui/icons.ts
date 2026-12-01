import {
  ArrowRight,
  Brain,
  ChartColumn,
  Check,
  ChevronDown,
  ClipboardList,
  HeartPulse,
  Lock,
  Menu,
  MessageCircle,
  PersonStanding,
  Shield,
  ShieldCheck,
  Soup,
  Star,
  Stethoscope,
  Thermometer,
  UserRound,
  Users,
  UsersRound,
  X,
} from "lucide";
import type { IconName } from "../../types";

export type IconNode = [string, Record<string, string | number | undefined>][];

/**
 * Lucide 1.84 ships a malformed Scale path (`0zV7`). These are the published
 * Lucide balance-scale paths, kept local so the icon renders.
 */
const Scale: IconNode = [
  ["path", { d: "M12 3v18" }],
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }],
  ["path", { d: "M7 21h10" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" }],
];

export const iconNodes: Record<IconName, IconNode> = {
  "arrow-right": ArrowRight,
  brain: Brain,
  "chart-column": ChartColumn,
  check: Check,
  "chevron-down": ChevronDown,
  "clipboard-list": ClipboardList,
  "heart-pulse": HeartPulse,
  lock: Lock,
  menu: Menu,
  "message-circle": MessageCircle,
  "person-standing": PersonStanding,
  scale: Scale,
  shield: Shield,
  "shield-check": ShieldCheck,
  soup: Soup,
  star: Star,
  stethoscope: Stethoscope,
  thermometer: Thermometer,
  "user-round": UserRound,
  users: Users,
  "users-round": UsersRound,
  x: X,
};
