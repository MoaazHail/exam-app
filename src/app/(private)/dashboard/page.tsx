'use client'
import { Button } from "@/shared/ui/button";

export default function Page() {

  return (
    <main className="flex flex-col justify-center items-center gap-4 p-4 min-h-[calc(100vh-4rem)] md:min-h-screen">
      <h1 className="text-2xl sm:text-4xl text-center font-semibold text-gray-800 first-letter:uppercase">
        this page <span className="text-red-500 uppercase">not working</span> now
      </h1>

      <Button variant="outline" size="lg" className="flex items-center gap-2" onClick={() => window.location.href = '/diplomas'}>
        <span className="text-gray-800">Go to diplomas</span>
      </Button>
    
    </main>
  )
}
