import { z } from "zod";


export const RegisterSchema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters"),
    email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/\d/, "Password must contain a number")
      .regex(/[^A-Za-z0-9]/, "Password must contain a symbol"),
    rePassword: z.string().min(1, "Confirm your password"),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian mobile number"),
    terms: z.boolean().refine((v) => v, "You must accept the terms"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export type RegisterData = z.infer<typeof RegisterSchema>;



export const LogInSchema = z.object({
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean(),
});

export type LoginData = z.infer<typeof LogInSchema>;




export const emailSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
});

export const codeSchema = z.object({
  resetCode: z.string().trim().regex(/^\d+$/, "The code must contain numbers only"),
});

export const passwordSchema = z
  .object({
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type EmailValues = z.infer<typeof emailSchema>;
export type CodeValues = z.infer<typeof codeSchema>;
export type PasswordValues = z.infer<typeof passwordSchema>;

