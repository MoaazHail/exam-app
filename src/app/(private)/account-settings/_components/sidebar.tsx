import React from 'react'
import NavLink from '../../diplomas/_components/nav-link'
import { ACCOUNT_SIDEBAR_LINKS } from '../../diplomas/_constants/sidebar.constant'
import ActionButton from './action-button'

export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 md:shrink-0 md:sticky md:top-6 bg-white shadow-md">
      {/* Links: a scrollable row on phones, a column from md up */}
      <nav className="p-2 md:p-4">
        <ul className="flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-visible md:min-h-[480px]">
          {ACCOUNT_SIDEBAR_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={href} className="shrink-0">
              <NavLink href={href} className="whitespace-nowrap">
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
