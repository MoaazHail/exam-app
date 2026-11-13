import { CircleUserRound, GraduationCap, LucideIcon, UserRound, Lock } from 'lucide-react';

export type SidebarLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const SIDEBAR_LINKS: SidebarLink[] = [
  { label: 'Diplomas', href: '/diplomas', icon: GraduationCap },
  { label: 'Account Settings', href: '/account-settings', icon: UserRound },
];

export const ACCOUNT_SIDEBAR_LINKS: SidebarLink[] = [
  { label: 'Profile', href: '/account-settings/profile', icon: CircleUserRound },
  { label: 'Change Password', href: '/account-settings/change-password', icon: Lock },
];