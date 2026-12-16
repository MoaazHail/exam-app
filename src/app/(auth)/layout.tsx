import { cn } from '@/shared/lib/utils/tailwind-cn';
import {FolderCode } from 'lucide-react';
import { INFO_LAYOUT } from './_constants/info.constant';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className=" grid grid-cols-1 md:grid-cols-2 overflow-hidden min-h-screen">
      <aside className=" relative">
        <div
          className={cn(
            'order-last md:order-first',
            'absolute inset-0 col-span-1 w-full h-screen bg-blue-100 blur-2xl overflow-hidden -z-10 ',

            // First Circle
            'before:absolute before:bg-blue-300 sm:before:size-40 md:before:size-60 lg:before:size-[402px] before:rounded-full',
            'before:top-20 before:-right-20',

            // Animation
            'before:animate-move-left-right',

            // Last Circle
            "after:absolute after:contents[' '] after:bg-blue-300 sm:after:size-40 md:after:size-60 lg:after:size-[402px] after:rounded-full",
            'after:-bottom-36 after:-left-20',

            // Animation
            'after:animate-move-right-left'
          )}
        ></div>
        <div className=" px-5 py-6 md:py-10 lg:px-32 lg:py-28">
          {/* Header */}
          <div className="flex justify-start items-center gap-2.5 text-blue-600  ">
            <FolderCode className="size-10" />
            <span className=" font-semibold text-xl capitalize">Exam App</span>
          </div>

          {/* Content: hidden on phones so the form is visible without scrolling */}
          {/* Title */}
          <h1 className=" hidden md:block font-bold first-letter:uppercase text-xl md:text-3xl pt-24 pb-16">
            Empower your learning journey with our smart exam platform.
          </h1>

          {/* Info */}
          <div className=" hidden md:flex flex-col justify-center items-start gap-9">
            {INFO_LAYOUT.map((item, index) => (
              <div className=" flex justify-start items-start gap-5" key={index}>
                {/* Icon */}
                <div className=" flex justify-center items-center border border-blue-600 text-blue-600 p-1.5">
                  <item.icon size={24} />
                </div>

                {/* Description */}
                <div className=" flex flex-col justify-center items-start">
                  {/* Title */}
                  <h2 className=" capitalize font-semibold text-xl text-blue-600">{item.title}</h2>

                  {/* Paragraph */}
                  <p>{item.paragraph}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {children}
    </section>
  );
}
