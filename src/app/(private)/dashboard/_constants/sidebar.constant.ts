import { GraduationCap, LucideIcon, UserRound } from 'lucide-react';

export type SidebarLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SIDEBAR_LINKS: SidebarLink[] = [
  { label: 'Diplomas', href: '/dashboard', icon: GraduationCap },
  { label: 'Account Settings', href: '/dashboard/account-settings', icon: UserRound },
];
