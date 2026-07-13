import { 
  Home, 
  Briefcase, 
  Flame, 
  Tv, 
  Bed, 
  Layers, 
  Lightbulb, 
  Armchair, 
  Sparkles, 
  Building, 
  ShieldCheck, 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ChevronDown, 
  Check, 
  Plus, 
  Minus, 
  Menu, 
  X, 
  Star, 
  ArrowUpRight, 
  Calendar, 
  DollarSign, 
  Filter, 
  CheckCircle2
} from 'lucide-react';
import { ReactElement } from 'react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size }: LucideIconProps): ReactElement | null {
  const iconProps = { className, ...(size ? { size } : {}) };

  switch (name) {
    case 'Home':
      return <Home {...iconProps} />;
    case 'Briefcase':
      return <Briefcase {...iconProps} />;
    case 'Flame':
      return <Flame {...iconProps} />;
    case 'Tv':
      return <Tv {...iconProps} />;
    case 'Bed':
      return <Bed {...iconProps} />;
    case 'Layers':
      return <Layers {...iconProps} />;
    case 'Lightbulb':
      return <Lightbulb {...iconProps} />;
    case 'Armchair':
      return <Armchair {...iconProps} />;
    case 'Sparkles':
      return <Sparkles {...iconProps} />;
    case 'Building':
      return <Building {...iconProps} />;
    case 'ShieldCheck':
      return <ShieldCheck {...iconProps} />;
    case 'Award':
      return <Award {...iconProps} />;
    case 'Phone':
      return <Phone {...iconProps} />;
    case 'Mail':
      return <Mail {...iconProps} />;
    case 'MapPin':
      return <MapPin {...iconProps} />;
    case 'Clock':
      return <Clock {...iconProps} />;
    case 'ArrowRight':
      return <ArrowRight {...iconProps} />;
    case 'ChevronDown':
      return <ChevronDown {...iconProps} />;
    case 'Check':
      return <Check {...iconProps} />;
    case 'Plus':
      return <Plus {...iconProps} />;
    case 'Minus':
      return <Minus {...iconProps} />;
    case 'Menu':
      return <Menu {...iconProps} />;
    case 'X':
      return <X {...iconProps} />;
    case 'Star':
      return <Star {...iconProps} />;
    case 'ArrowUpRight':
      return <ArrowUpRight {...iconProps} />;
    case 'Calendar':
      return <Calendar {...iconProps} />;
    case 'DollarSign':
      return <DollarSign {...iconProps} />;
    case 'Filter':
      return <Filter {...iconProps} />;
    case 'CheckCircle2':
      return <CheckCircle2 {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
}
