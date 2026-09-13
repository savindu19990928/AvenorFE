import {
  DropletIcon,
  FactoryIcon,
  HeadphonesIcon,
  HeartHandshakeIcon,
  LayersIcon,
  PenToolIcon,
  ScissorsIcon,
  ShieldCheckIcon,
  ShirtIcon,
  TargetIcon,
  TimerIcon,
  TruckIcon,
  WalletIcon } from
'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const iconMap: Record<string, LucideIcon> = {
  droplet: DropletIcon,
  factory: FactoryIcon,
  handshake: HeartHandshakeIcon,
  headphones: HeadphonesIcon,
  layers: LayersIcon,
  pen: PenToolIcon,
  scissors: ScissorsIcon,
  shield: ShieldCheckIcon,
  shirt: ShirtIcon,
  target: TargetIcon,
  timer: TimerIcon,
  truck: TruckIcon,
  wallet: WalletIcon
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? ShirtIcon;
}