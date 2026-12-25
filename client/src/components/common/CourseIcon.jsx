import {
  BarChart3,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Globe,
  LayoutGrid,
  Lock,
  MessageSquare,
  Shield,
  Terminal,
  Wifi,
} from 'lucide-react';

const ICON_MAP = {
  cpu: Cpu,
  code: Code2,
  wifi: Wifi,
  cloud: Cloud,
  layout: LayoutGrid,
  brain: Brain,
  shield: Shield,
  globe: Globe,
  barChart: BarChart3,
  lock: Lock,
  messageSquare: MessageSquare,
  terminal: Terminal,
};

/**
 * Renders the appropriate Lucide icon for a course using its data-driven icon key.
 */
export default function CourseIcon({ name, size = 20 }) {
  const IconComponent = ICON_MAP[name] || Cpu;
  return <IconComponent size={size} aria-hidden="true" />;
}
