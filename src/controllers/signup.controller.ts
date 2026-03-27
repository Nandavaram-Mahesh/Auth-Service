import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
// import PrismaClient  from '@prisma/client'
import { z } from 'zod'

// import { generateTokens } from '../utils/jwt.utils'
import { SignUpInput } from "../dto/auth.dto.js";
import { signupSchema } from '../schemas/auth.schema.js';
import { prisma } from '../utils/prisma.js';
import { generateTokens } from '../utils/jwt.utils.js';


// Pattern 1 — Token on signup (what we built)
// After a user signs up, they're immediately logged in. No need to fill the form again. Most modern apps (GitHub, Notion, Vercel) do this. The signup is the first login.

// Pattern 2 — No token on signup
// Signup just creates the account and returns a success message. The user is then redirected to the login page to authenticate separately. More common in apps that require email verification before granting access.



const signupHandler = async(req: Request, res: Response)=>{
    try{
        // 1. Validate input — throws ZodError if invalid
        const { email, password, name } = signupSchema.parse(req.body)
        
         // 2. Check for existing user (prevents duplicate accounts)
        const existing = await prisma.user.findUnique({ where: { email } })
        
        if (existing) {
            return res.status(409).json({ error: 'Email already registered' })
        }

         // 3. Hash password — NEVER store plain text
        const passwordHash = await bcrypt.hash(password, 12)

        // 4. Create user in database
        const user = await prisma.user.create({
            data: { email, passwordHash, name },
            select: { id: true, email: true, name: true } // never return passwordHash
        })

        // 5. Generate JWT and return to client
        const tokens = generateTokens({ userId: user.id, email: user.email })

        res.status(201).json({ user, ...tokens })

    }catch(err){
        if (err instanceof z.ZodError) {
            return res.status(400).json({ error: err.issues})
        }
        res.status(500).json({ error: 'Internal server error' })
    }
}

export {signupHandler};

