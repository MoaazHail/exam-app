import Image from 'next/image';
import { FolderCode } from 'lucide-react';
import { User } from 'next-auth';
import { getSession } from '@/shared/lib/auth/session';
import logo from '../../../../public/assets/icons/Final Logo 1.png';
import { SIDEBAR_LINKS } from '../../../app/(private)/diplomas/_constants/sidebar.constant';
import SidebarShell from '../../../app/(private)/diplomas/_components/sidebar-shell';
import NavLink from '../../../app/(private)/diplomas/_components/nav-link';
import UserMenu from '../../../app/(private)/diplomas/_components/user-menu';

export default async function Sidebar() {
  // Session
  const session = await getSession();
  
  // The session callback replaces `session.user` with the API user object
  const user = session?.user as Partial<User['user']> | undefined;

  const name = user?.firstName || user?.username || 'User';
  const initials = `${user?.firstName?.[0] ?? name[0]}${user?.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <SidebarShell logo={<Image src={logo} alt="Elevate" priority />}>
      <div className="h-full flex flex-col px-6 py-10 md:px-8 overflow-y-auto">
        {/* Logo */}
        <div>
          <Image src={logo} alt="Elevate" className="w-48 max-w-full" priority />
          <div className="flex justify-start items-center gap-2.5 text-blue-600 mt-3">
            <FolderCode className="size-6" />
            <span className="font-semibold text-lg">Exam App</span>
          </div>
        </div>

        {/* Links */}
        <nav className="mt-14">
          <ul className="flex flex-col gap-2.5">
            {SIDEBAR_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <NavLink href={href}>
                  <Icon className="size-5 shrink-0" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul> 
        </nav>

        {/* User */}
        <div className="mt-auto pt-10 flex items-center gap-2.5">
          <div className="size-14 shrink-0 grid place-items-center border border-blue-600 bg-blue-100 text-blue-600 font-semibold">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-blue-600 font-medium">{name}</p>
            <p className="truncate text-sm text-gray-500">{user?.email}</p>
          </div>

          <UserMenu />
        </div>
      </div>
    </SidebarShell>
  );
}
