import jwt from 'jsonwebtoken';

interface TokenPayload {
  userId: string
  email:  string
}

export function generateTokens(payload: TokenPayload){
    
    const accessToken = jwt.sign(
        payload,
        process.env.JWT_SECRET!,
        { expiresIn: '15m' } 
    )

    const refreshToken = jwt.sign(
        { userId: payload.userId },
        process.env.JWT_SECRET!,
        { expiresIn: '7d' }   // long-lived refresh token
    )
    
    return {accessToken,refreshToken}

}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload
}

