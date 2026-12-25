import {
  AlertCircle,
  Award,
  BookCheck,
  BookOpen,
  Briefcase,
  Calculator,
  Cog,
  Factory,
  Brain,
  Dices,
  FileText,
  Flame,
  HelpCircle,
  PenLine,
  Receipt,
  Percent,
  Scale,
  BadgeCheck,
  Target,
  Timer,
  TrendingUp,
  Trophy,
  Zap,
  Users,
  type LucideIcon,
} from 'lucide-react';

/**
 * Icons that data refers to by name (subjects.json, badges, stat cards).
 * Listed explicitly so the app ships only these, not all ~1,500 Lucide icons
 * (`import * as Icons` pulled in about 150 KB compressed).
 */
const ICONS: Record<string, LucideIcon> = {
  AlertCircle,
  Award,
  BookCheck,
  BookOpen,
  Briefcase,
  Calculator,
  Cog,
  Factory,
  Brain,
  Dices,
  FileText,
  Flame,
  HelpCircle,
  PenLine,
  Receipt,
  Percent,
  Scale,
  BadgeCheck,
  Target,
  Timer,
  TrendingUp,
  Trophy,
  Zap,
  Users,
};

export const iconByName = (name: string, fallback: LucideIcon = HelpCircle): LucideIcon => ICONS[name] ?? fallback;
