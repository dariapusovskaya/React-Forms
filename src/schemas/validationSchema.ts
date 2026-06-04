import { z } from 'zod';

const validateEmail = (email: string): boolean => {
    if (!email.includes('@')) return false;

    const [localPart, domain] = email.split('@');
    if (!localPart || localPart.length === 0) return false;
    if (!domain || !domain.includes('.')) return false;
    return true;
};

export const formSchema = z.object({
    name: z.string()
        .min(1, 'Name is required')
        .regex(/^[A-Z]/, 'First letter must be uppercase'),

    age: z.any().transform(val => {
        const num = Number(val);
        if (isNaN(num)) throw new Error('Age must be a number');
        if (num < 0) throw new Error('Age cannot be negative');
        if (num > 150) throw new Error('Age must be realistic');
        return num;
    }),

    email: z.string()
        .min(1, 'Email is required')
        .refine(validateEmail, 'Invalid email format'),

    gender: z.string().refine(val => ['male', 'female', 'other'].includes(val), {
        message: 'Please select gender'
    }),

    terms: z.boolean()
    .refine(val => val === true, 'You must accept Terms and Conditions'),
  
    password: z.string()
        .min(6, 'Password must be at least 6 characters'),
  
    confirmPassword: z.string(),
  
    country: z.string()
        .min(1, 'Please select a country'),
  
    image: z.string()
        .min(1, 'Please upload an image')
    }).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"]
});