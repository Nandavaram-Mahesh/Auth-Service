import { z } from 'zod'

const signupSchema  = z.object({
    email:z.email('Invalid email address'),
    password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Need at least one uppercase letter')
    .regex(/[0-9]/, 'Need at least one number'),
  name: z.string().optional(),
})

const loginSchema = z.object({
  email:    z.email(),
  password: z.string().min(1),
})

type SignUpInput = z.infer<typeof signupSchema>

export {SignUpInput,signupSchema,loginSchema}

