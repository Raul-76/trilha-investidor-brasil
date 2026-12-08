import {
  Activity,
  BookOpen,
  Building,
  Building2,
  Calculator,
  Compass,
  FileText,
  Flame,
  Globe,
  Landmark,
  Percent,
  PieChart,
  Receipt,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Triangle,
} from 'lucide-react';

interface TopicIconProps {
  name: string;
  className?: string;
}

export function TopicIcon({ name, className = 'w-4 h-4' }: TopicIconProps) {
  switch (name) {
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Calculator':
      return <Calculator className={className} />;
    case 'Triangle':
      return <Triangle className={className} />;
    case 'Landmark':
      return <Landmark className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'FileText':
      return <FileText className={className} />;
    case 'ShieldAlert':
      return <ShieldAlert className={className} />;
    case 'Building':
      return <Building className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'PieChart':
      return <PieChart className={className} />;
    case 'Receipt':
      return <Receipt className={className} />;
    case 'Percent':
      return <Percent className={className} />;
    case 'Rocket':
      return <Rocket className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}
