import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

// Home page redirects to support (main module) or login
export default async function HomePage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  // Redirect authenticated users to the support module (main entry point)
  redirect('/support');
}
