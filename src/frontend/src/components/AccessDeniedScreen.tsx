import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ShieldAlert, Home } from 'lucide-react';

interface AccessDeniedScreenProps {
  reason: 'login' | 'admin';
}

export default function AccessDeniedScreen({ reason }: AccessDeniedScreenProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-6">
          <ShieldAlert className="h-16 w-16 mx-auto text-earth-600 mb-4" />
          <h1 className="text-3xl font-bold text-earth-900 mb-2">Access Denied</h1>
          <p className="text-earth-600">
            {reason === 'login'
              ? 'You need to be logged in to access this page.'
              : 'You do not have permission to access this page. Admin access is required.'}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild variant="default">
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Return Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
