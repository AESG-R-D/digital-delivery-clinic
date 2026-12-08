'use client';

// AESG Digital Delivery Clinic - Login Page
// Official AESG Branding: Green #008C95, Gray #343741

import { Suspense, useState, useEffect, useCallback } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { AESGLogo } from '@/components/ui/aesg-logo';
import { DEMO_USERS } from '@/lib/auth';
import { getInitials, cn } from '@/lib/utils';
import { UserRole } from '@/types';
import { Loader2, Shield, Users, Wrench, Building2 } from 'lucide-react';

// Wrapper component that uses useSearchParams
function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);

  const handleLogin = useCallback(async (email: string) => {
    setIsLoading(true);
    setSelectedEmail(email);

    try {
      const result = await signIn('demo-login', {
        email,
        redirect: false,
      });

      if (result?.error) {
        console.error('Login error:', result.error);
        setIsLoading(false);
        setSelectedEmail(null);
      } else {
        router.push('/support');
        router.refresh();
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      setSelectedEmail(null);
    }
  }, [router]);

  // Check for demo user pre-selection
  useEffect(() => {
    const demoEmail = searchParams.get('demo');
    if (demoEmail) {
      handleLogin(demoEmail);
    }
  }, [searchParams, handleLogin]);

  // Group users by role
  const superAdmins = DEMO_USERS.filter((u) => u.role === UserRole.SUPER_ADMIN);
  const ddEngineers = DEMO_USERS.filter((u) => u.role === UserRole.DD_ENGINEER);
  const engineers = DEMO_USERS.filter((u) => u.role === UserRole.ENGINEER);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f8fafa] via-white to-[#e6f4f5] p-4">
      {/* AESG Header Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#008C95]" />

      {/* Logo & Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <AESGLogo size="xl" showSubtitle={false} />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#343741]">
          Digital Delivery Clinic
        </h1>
        <p className="text-[#343741]/70 mt-1">
          Technical Support & Knowledge Platform
        </p>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-2xl shadow-xl border-0 bg-white">
        <CardHeader className="text-center pb-2 bg-[#343741] text-white rounded-t-lg">
          <CardTitle className="text-xl">Welcome</CardTitle>
          <CardDescription className="text-white/80">
            Select a demo user to sign in
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          {/* Production Auth Note */}
          <div className="bg-[#008C95]/10 rounded-lg p-4 text-sm border border-[#008C95]/20">
            <div className="flex items-center gap-2 text-[#343741]">
              <Building2 className="h-4 w-4 text-[#008C95]" />
              <span>
                <strong>Production:</strong> Microsoft Entra ID Single Sign-On
              </span>
            </div>
          </div>

          <Separator />

          {/* Super Admin */}
          <div>
            <h3 className="text-sm font-semibold text-[#343741] mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#008C95]" />
              Super Administrator
            </h3>
            <div className="grid gap-2">
              {superAdmins.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isLoading={isLoading && selectedEmail === user.email}
                  isDisabled={isLoading}
                  onClick={() => handleLogin(user.email)}
                />
              ))}
            </div>
          </div>

          {/* DD Engineers */}
          <div>
            <h3 className="text-sm font-semibold text-[#343741] mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#008C95]" />
              Digital Delivery Team
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {ddEngineers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isLoading={isLoading && selectedEmail === user.email}
                  isDisabled={isLoading}
                  onClick={() => handleLogin(user.email)}
                />
              ))}
            </div>
          </div>

          {/* Engineers */}
          <div>
            <h3 className="text-sm font-semibold text-[#343741] mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-[#008C95]" />
              Engineers (End Users)
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {engineers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isLoading={isLoading && selectedEmail === user.email}
                  isDisabled={isLoading}
                  onClick={() => handleLogin(user.email)}
                  compact
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <p className="mt-8 text-sm text-[#343741]/60">
        AESG Digital Delivery Clinic • POC v0.1.0
      </p>
    </div>
  );
}

// Loading fallback
function LoginSkeleton() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#f8fafa] via-white to-[#e6f4f5]">
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#008C95]" />
      <Skeleton className="w-12 h-12 rounded-lg mb-4" />
      <Skeleton className="h-8 w-64 mb-2" />
      <Skeleton className="h-4 w-48" />
      <Skeleton className="w-full max-w-2xl h-96 mt-8 rounded-lg" />
    </div>
  );
}

// Main page component with Suspense boundary
export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginContent />
    </Suspense>
  );
}

// User Card Component
interface UserCardProps {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    department: string;
    jobTitle: string;
  };
  isLoading: boolean;
  isDisabled: boolean;
  onClick: () => void;
  compact?: boolean;
}

function UserCard({ user, isLoading, isDisabled, onClick, compact }: UserCardProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        'h-auto justify-start gap-3 p-3 transition-all border-2 hover:border-[#008C95] hover:bg-[#008C95]/5',
        isLoading && 'border-[#008C95] bg-[#008C95]/10',
        compact ? 'flex-col items-center text-center' : ''
      )}
      onClick={onClick}
      disabled={isDisabled}
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin text-[#008C95]" />
      ) : (
        <Avatar className={cn('h-10 w-10', compact && 'h-8 w-8')}>
          <AvatarFallback className="bg-[#008C95] text-white text-sm font-semibold">
            {getInitials(user.name)}
          </AvatarFallback>
        </Avatar>
      )}
      <div className={cn('flex flex-col', compact ? 'items-center' : 'items-start')}>
        <span className={cn('font-semibold text-[#343741]', compact && 'text-sm')}>{user.name}</span>
        {!compact && (
          <span className="text-xs text-[#343741]/60">
            {user.department} • {user.jobTitle}
          </span>
        )}
        {compact && (
          <span className="text-xs text-[#343741]/60">{user.department}</span>
        )}
      </div>
    </Button>
  );
}
