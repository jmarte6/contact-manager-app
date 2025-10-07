// app/api/contacts/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserIdFromToken } from '@/lib/auth';

// GET: Obtener todos los contactos del usuario autenticado
export async function GET(request: Request) {
  try {
    const userId = await getUserIdFromToken(request);
    
    const contacts = await prisma.contact.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(contacts);
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'Error al obtener contactos' },
      { status: 500 }
    );
  }
}

// POST: Crear un nuevo contacto
export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromToken(request);
    const { name, email, phone } = await request.json();

    // Validaciones básicas
    if (!name || !email) {
      return NextResponse.json(
        { message: 'Nombre y email son requeridos' },
        { status: 400 }
      );
    }

    const newContact = await prisma.contact.create({
      data: {
        name,
        email,
        phone,
        userId
      }
    });

    return NextResponse.json(newContact, { status: 201 });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json(
        { message: 'El email ya existe' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Error al crear el contacto' },
      { status: 500 }
    );
  }
}