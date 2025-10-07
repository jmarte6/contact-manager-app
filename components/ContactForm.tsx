// components/ContactForm.tsx
import React, { useState, useEffect } from 'react';
import Input from './Input';
import Button from './Button';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
}

interface ContactFormProps {
  contact?: ContactFormData & { id?: number };
  onSubmit: (data: ContactFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ContactForm({ 
  contact, 
  onSubmit, 
  onCancel, 
  isLoading = false 
}: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name,
        email: contact.email,
        phone: contact.phone || '',
      });
    }
  }, [contact]);

  const validateForm = (): boolean => {
    const newErrors: Partial<ContactFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await onSubmit(formData);
    } catch (error) {
      // El error se maneja en el componente padre
    }
  };

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nombre"
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        placeholder="Ej: Juan Pérez"
        required
        className={errors.name ? 'border-red-500' : ''}
      />
      {errors.name && <p className="text-red-500 text-sm -mt-3">{errors.name}</p>}

      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        placeholder="Ej: juan@ejemplo.com"
        required
        className={errors.email ? 'border-red-500' : ''}
      />
      {errors.email && <p className="text-red-500 text-sm -mt-3">{errors.email}</p>}

      <Input
        label="Teléfono"
        value={formData.phone}
        onChange={(e) => handleChange('phone', e.target.value)}
        placeholder="Ej: +1 234 567 8900"
      />

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
        >
          {isLoading ? 'Guardando...' : contact?.id ? 'Actualizar' : 'Crear'} Contacto
        </Button>
      </div>
    </form>
  );
}