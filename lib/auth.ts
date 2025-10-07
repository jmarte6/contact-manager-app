// lib/auth.ts
import { jwtVerify } from 'jose';

export async function getUserIdFromToken(request: Request): Promise<number> {
  const token = request.headers.get('cookie')?.match(/token=([^;]+)/)?.[1];
  
  if (!token) {
    throw new Error('No autorizado');
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    
    if (!payload.userId) {
      throw new Error('Token inválido');
    }

    return Number(payload.userId);
  } catch (error) {
    throw new Error('Token inválido o expirado');
  }
}