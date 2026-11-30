import {
  AppWindow,
  DoorOpen,
  Factory,
  Grid3x3,
  Layers,
  PenTool,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

const iconMap = {
  ruler: Ruler,
  layers: Layers,
  shield: ShieldCheck,
  window: AppWindow,
  door: DoorOpen,
  factory: Factory,
  wrench: Wrench,
  pen: PenTool,
  grid: Grid3x3,
  spark: Sparkles,
};

export default function Icon({ name, size = 22 }) {
  const Glyph = iconMap[name] || Sparkles;
  return <Glyph size={size} strokeWidth={1.4} aria-hidden="true" />;
}
