import React from 'react'
import NavLink from '../../diplomas/_components/nav-link'
import { ACCOUNT_SIDEBAR_LINKS } from '../../diplomas/_constants/sidebar.constant'
import ActionButton from './action-button'

export default function Sidebar() {
  return (
    <aside className="bg-white shadow-md w-64 h-screen fixed flex flex-col justify-start items-center top-40 left-72 z-50">
      {/* Links */}
      <nav className="mt-14 h-[550px]">
        <ul className="flex flex-col gap-2.5 h-full">
          {ACCOUNT_SIDEBAR_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <NavLink href={href}>
                <Icon className="size-5 shrink-0" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
          {/* Action button */}
          <ActionButton />
        </ul>
      </nav>
    </aside>
  )
}
