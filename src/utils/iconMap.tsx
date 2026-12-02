import {
  Building2,
  Candy,
  ClipboardList,
  Cookie,
  CupSoda,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../types/content';

const ICON_MAP: Record<IconKey, LucideIcon> = {
  'shield-check': ShieldCheck,
  'user-check': UserCheck,
  truck: Truck,
  cookie: Cookie,
  candy: Candy,
  'cup-soda': CupSoda,
  'clipboard-list': ClipboardList,
  'map-pin': MapPin,
  'package-check': PackageCheck,
  'building-2': Building2,
  'message-circle': MessageCircle,
};

export function getIconComponent(iconKey: IconKey): LucideIcon {
  return ICON_MAP[iconKey];
}
