import React from 'react'
import Title from '../_components/title'
import Footer from '../_components/footer';
import RegisterForm from './_components/register-form';

function Page() {
  return (
    <main className=" flex flex-col justify-center items-start mx-auto">
          {/* Form Title */}
          <Title label="register" />
    
          {/* Form */}
          <RegisterForm />
    
          {/* Form Footer */}
          <Footer paragraph="Already have an account? " actionLabel="Login" href="/login" className=" text-center" />
        </main>
  )
}

export default Page