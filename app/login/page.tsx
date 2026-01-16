'use client';
import { useRouter } from 'next/navigation';
import { Login } from '../components/login';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
    router.push('/'); // redirect ke home setelah login
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      
        <Login onLogin={handleLogin} />
      </div>
    
  );
}
