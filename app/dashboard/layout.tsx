// app/dashboard/layout.tsx
'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Button from '@/components/Button';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // 1. Lógica de Autenticación y Redirección
    if (!isLoading && !user) {
      router.push('/login');
    }

    // 2. Lógica para forzar el scroll al inicio (coordenadas x:0, y:0)
    // Esto asegura que la página inicie en la parte superior cada vez que se cargue el layout.
    window.scrollTo(0, 0); 
  }, [user, isLoading, router]); // Se ejecuta tras la carga/cambios en user, isLoading, o router

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full mx-4">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900">Cargando dashboard</h3>
              <p className="text-gray-600 mt-1">Preparando tu espacio de trabajo...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* ... (El resto de tu código de Layout sigue igual) ... */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo y Título */}
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg">
                <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Panel de Contactos
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Gestiona tus contactos de forma eficiente
                </p>
              </div>
            </div>

            {/* Información de Usuario y Logout */}
            <div className="flex items-center space-x-6">
              {/* Tarjeta de Usuario */}
              <div className="hidden sm:flex items-center space-x-3 bg-white/60 rounded-xl px-4 py-2 border border-gray-200/60 shadow-sm">
                <div className="flex-shrink-0">
                  <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                    {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">
                    {user.name || 'Usuario'}
                  </p>
                  <p className="text-xs text-gray-600 truncate max-w-[150px]">
                    {user.email}
                  </p>
                </div>
              </div>

              {/* Botón de Logout - DISEÑO ACTUALIZADO */}
              <Button
                onClick={logout}
                className="bg-gradient-to-r from-gray-100 to-gray-50 hover:from-white hover:to-gray-100
                          text-gray-800 font-semibold hover:text-gray-900
                          border border-gray-300/60 hover:border-gray-400 shadow-sm hover:shadow-md
                          transition-all duration-200 transform hover:-translate-y-0.5 active:scale-95
                          active:bg-gray-200 px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                <svg className="h-5 w-5 mr-2 text-gray-700 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline text-gray-700">Cerrar Sesión</span>
                <span className="sm:hidden">
                  <svg className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb/Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <span className="hover:text-gray-900 transition-colors cursor-pointer">
            Dashboard
          </span>
          <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-900 font-medium">Contactos</span>
        </nav>
      </div>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto pb-8 px-4 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/60 backdrop-blur-sm border-t border-gray-200/60 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Sistema de Gestión de Contactos</span>
            </div>
            <div className="text-sm text-gray-500 text-center md:text-right">
              <p>Desarrollado por <span className="font-semibold text-gray-700">Jose Miguel Marte</span></p>
              <p className="text-xs mt-1">Diplomado en Programación - Git, React JS & React Native</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}