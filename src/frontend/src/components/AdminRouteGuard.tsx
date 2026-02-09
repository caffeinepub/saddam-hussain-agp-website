import { ReactNode } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useIsCallerAdmin } from '../hooks/useIsCallerAdmin';
import AccessDeniedScreen from './AccessDeniedScreen';
import { Loader2 } from 'lucide-react';

interface AdminRouteGuardProps {
  children: ReactNode;
}

export default function AdminRouteGuard({ children }: AdminRouteGuardProps) {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: isAdmin, isLoading: adminCheckLoading } = useIsCallerAdmin();

  if (isInitializing || adminCheckLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-earth-600" />
          <p className="text-earth-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!identity) {
    return <AccessDeniedScreen reason="login" />;
  }

  if (!isAdmin) {
    return <AccessDeniedScreen reason="admin" />;
  }

  return <>{children}</>;
}
