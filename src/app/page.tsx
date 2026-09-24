import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";

export default function page() {
  return (
    <main className=" flex flex-col justify-center items-center ">
      <div className=" w-96 my-5 ">
        <Input  />
      </div>
      <Button>
        Click me
      </Button>
    </main>
  )}
