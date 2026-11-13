import { z } from 'zod';

// Password regex
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


// ------------------------------ Login Schemas ------------------------------
const loginSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().regex(passwordRegex, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
});

export type LoginSchema = z.infer<typeof loginSchema>;

// ------------------------------ Register Schemas ------------------------------
const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(100, 'Username must be at most 100 characters'),
  firstName: z.string().min(0, 'First name must be at least 2 characters').max(100, 'First name must be at most 100 characters'),
  lastName: z.string().min(0, 'Last name must be at least 2 characters').max(100, 'Last name must be at most 100 characters'),
  email: z.email('Invalid email address'),
  password: z.string().regex(passwordRegex, 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  rePassword: z.string().min(1, ('Please confirm your password')),
  phone: z.string().regex(/^01[0125]\d{8}$/, 'Invalid phone number')
})
.refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
});

export type RegisterSchema = z.infer<typeof registerSchema>;

// Profile: same as register without the password fields
const profileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters').max(100, 'Username must be at most 100 characters'),
  firstName: z.string().max(100, 'First name must be at most 100 characters'),
  lastName: z.string().max(100, 'Last name must be at most 100 characters'),
  email: z.email('Invalid email address'),
  phone: z.string().regex(/^01[0125]\d{8}$/, 'Invalid phone number'),
});

export type ProfileSchema = z.infer<typeof profileSchema>;


// ------------------------------ Forgot Password Schemas ------------------------------
const step1Schema = z.object({
  email: z.email('Invalid email address'),
});

export type Step1Schema = z.infer<typeof step1Schema>;

const step3Schema = z.object({
  newPassword: z.string().regex(passwordRegex, 'Password must contain at least one uppercase letter,one lowercase letter, one number, and one special character'),
  confirmPassword: z.string().min(1, ('Please confirm your password')),
}).refine(data => data.newPassword === data.confirmPassword,{
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

export type Step3Schema = z.infer<typeof step3Schema>;

export{
  loginSchema,
  registerSchema,
  profileSchema,
  step1Schema,
  step3Schema
}