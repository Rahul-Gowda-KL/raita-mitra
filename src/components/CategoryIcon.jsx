import {
  Sprout,
  HeartHandshake,
  Milk,
  Egg,
  Fish,
  Tractor,
  Droplets,
  Landmark,
  ShieldCheck,
  Users,
  Layers,
} from 'lucide-react';

const ICON_MAP = {
  Sprout,
  HeartHandshake,
  Milk,
  Egg,
  Fish,
  Tractor,
  Droplets,
  Landmark,
  ShieldCheck,
  Users,
};

export default function CategoryIcon({ name, size = 22, className = '', strokeWidth = 2 }) {
  const Icon = ICON_MAP[name] || Layers;
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
