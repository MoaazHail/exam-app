import { GraduationCap, LucideIcon, UserRound } from 'lucide-react';

export type SidebarLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SIDEBAR_LINKS: SidebarLink[] = [
  { label: 'Diplomas', href: '/diplomas', icon: GraduationCap },
  { label: 'Account Settings', href: '/account-settings', icon: UserRound },
];
