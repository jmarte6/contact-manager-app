// app/api/contacts/[id]/route.ts
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getUserIdFromToken } from '@/lib/auth';

// PUT: Actualizar un contacto
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const userId = await getUserIdFromToken(request);
    const { name, email, phone } = await request.json();

    // Verificar que el contacto pertenece al usuario
    const existingContact = await prisma.contact.findFirst({
      where: { 
        id: parseInt(params.id),
        userId 
      }
    });

    if (!existingContact) {
      return NextResponse.json(
        { message: 'Contacto no encontrado' },
        { status: 404 }
      );
    }

    const updatedContact = await prisma.contact.update({
      where: { id: parseInt(params.id) },
      data: { name, email, phone }
    });

    return NextResponse.json(updatedContact);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json(
        { message: 'El email ya existe' },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { message: 'Error al actualizar el contacto' },
      { status: 500 }
    );
  }
}

// DELETE: Eliminar un contacto
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const userId = await getUserIdFromToken(request);

    // Verificar que el contacto pertenece al usuario
    const existingContact = await prisma.contact.findFirst({
      where: { 
        id: parseInt(params.id),
        userId 
      }
    });

    if (!existingContact) {
      return NextResponse.json(
        { message: 'Contacto no encontrado' },
        { status: 404 }
      );
    }

    await prisma.contact.delete({
      where: { id: parseInt(params.id) }
    });

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return NextResponse.json(
      { message: 'Error al eliminar el contacto' },
      { status: 500 }
    );
  }
}