import Title from "../_components/title";
import ManageSteps from "./_components/manage-steps";

export default function Page() {
  return (
    <main className=" flex flex-col justify-center items-start mx-auto w-full max-w-[28rem] px-3 pb-4">
        
        
        {/* Form Title */}
        <Title label="forgot password" description="Don’t worry, we will help you recover your account." />

        {/* Manage Steps */}
        <ManageSteps />



    </main>
  )
}
