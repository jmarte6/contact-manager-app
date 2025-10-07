// app/dashboard/page.tsx
'use client';
import { useEffect, useState } from 'react';
import { useContacts } from '@/context/ContactContext';
import { useAuth } from '@/context/AuthContext';
import { Table, TableHead, TableHeader, TableBody, TableRow, TableCell } from '@/components/Table';
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import ContactForm, { ContactFormData } from '@/components/ContactForm';

export default function DashboardPage() {
  const { contacts, loading, error, fetchContacts, createContact, updateContact, deleteContact } = useContacts();
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<any>(null);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleCreateContact = async (data: ContactFormData) => {
    await createContact(data);
    setIsModalOpen(false);
  };

  const handleUpdateContact = async (data: ContactFormData) => {
    if (editingContact) {
      await updateContact(editingContact.id, data);
      setEditingContact(null);
      setIsModalOpen(false);
    }
  };

  const handleDeleteContact = async (id: number) => {
    setDeleteLoading(id);
    try {
      await deleteContact(id);
    } catch (error) {
      console.error('Error al eliminar contacto:', error);
    } finally {
      setDeleteLoading(null);
    }
  };

  const openCreateModal = () => {
    setEditingContact(null);
    setIsModalOpen(true);
  };

  const openEditModal = (contact: any) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingContact(null);
  };

  if (loading && contacts.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Cargando contactos...</div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold text-gray-900">Contactos</h1>
          <p className="mt-2 text-sm text-gray-700">
            Gestiona tu lista de contactos. Actualmente tienes {contacts.length} contacto(s).
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Button
            onClick={openCreateModal}
            variant="primary"
          >
            + Nuevo Contacto
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="mt-8">
        <Table>
          <TableHead>
            <TableHeader>Nombre</TableHeader>
            <TableHeader>Email</TableHeader>
            <TableHeader>Teléfono</TableHeader>
            <TableHeader>Acciones</TableHeader>
          </TableHead>
          <TableBody>
            {contacts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                  No hay contactos para mostrar. ¡Crea tu primer contacto!
                </TableCell>
              </TableRow>
            ) : (
              contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="font-medium">{contact.name}</TableCell>
                  <TableCell>{contact.email}</TableCell>
                  <TableCell>{contact.phone || 'N/A'}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => openEditModal(contact)}
                        variant="secondary"
                        className="text-xs"
                      >
                        Editar
                      </Button>
                      <Button
                        onClick={() => handleDeleteContact(contact.id)}
                        variant="danger"
                        className="text-xs"
                        disabled={deleteLoading === contact.id}
                      >
                        {deleteLoading === contact.id ? 'Eliminando...' : 'Eliminar'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingContact ? 'Editar Contacto' : 'Crear Nuevo Contacto'}
      >
        <ContactForm
          contact={editingContact}
          onSubmit={editingContact ? handleUpdateContact : handleCreateContact}
          onCancel={closeModal}
          isLoading={loading}
        />
      </Modal>
    </div>
  );
}