import PasswordInput from '@/components/shared/password-input';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React from 'react';

export default function page() {
  return (
    <main className=" flex flex-col justify-center items-center ">
      home page
      <Input placeholder="Enter number" error={true} />
      <p className=" text-3xl text-blue-600">password type</p>
      <PasswordInput />
      <Label className=" text-3xl text-red-600">password type</Label>
      <PasswordInput error={true} />
    </main>
  );
}
