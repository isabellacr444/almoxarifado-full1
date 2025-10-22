import jwt, { SignOptions } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN || '1h') as `${number}${"d" | "h" | "m" | "s"}`;

export function signToken(payload: object): string {
  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN, // agora TypeScript aceita
  };
  return jwt.sign(payload, JWT_SECRET, options);
}
export function verifyToken(token: string): object | string {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
}