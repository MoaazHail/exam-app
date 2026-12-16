import React from 'react';
import Title from '../_components/title';
import LoginForm from './_components/login-form';
import Footer from '../_components/footer';

export default function Page() {
  return (
    <main className=" flex flex-col justify-center items-start mx-auto p-2">
      {/* Form Title */}
      <Title label="login" />

      {/* Form */}
      <LoginForm />

      {/* Form Footer */}
      <Footer paragraph="Don’t have an account?" actionLabel="Create yours" href="/register" className=" text-center" />
    </main>
  );
}
