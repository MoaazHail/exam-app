import { ChevronRight } from 'lucide-react'
import React from 'react'

type DashboardLayoutProps={
  children: React.ReactNode
}
function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <main className="flex flex-row justify-start items-start mx-auto">
      <aside className="w-64 h-screen fixed top-0 left-0 bg-blue-50 p-4 z-50">
        {/* Button */}
        <div className="absolute -right-5 bottom-1/2 flex justify-center items-center p-2 w-fit rounded-full bg-blue-100 ">
          <ChevronRight className=" text-blue-500"/>
        </div>

        {/* Logo */}
        <div>
          
        </div>
        layout
      </aside>

      <section className="w-full md:ml-64 bg-orange-500">
        <header className="h-16 bg-blue-100 flex justify-start items-center px-4">
          <h2>home</h2>
        </header>
        {/* Children */}
        {children}
      </section>
      </main>
  )
}

export default DashboardLayout