'use client';
import { useRouter } from 'next/navigation';
import Register from '../components/register';

export default function RegisterPage() {
  const router = useRouter();

  const handleRegisterSuccess = () => {
    router.push('/login'); // redirect ke login
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <Register onRegister={handleRegisterSuccess} />
    </div>
  );
}
