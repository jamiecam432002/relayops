import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { Navigate, Outlet, useLocation } from 'react-router';

export default function RequireOrganization() {
	const { user, initializing } = useAuth();
	const { activeMembership, isLoading, error } = useOrganization();

	const location = useLocation();

	if (initializing) {
		return <p>Checking your session...</p>;
	}

	if (!user) {
		return <Navigate to='/login' state={{ from: location }} replace />;
	}

	if (isLoading) {
		return <p>Loading your organizations...</p>;
	}

	if (error) {
		return <p>Unable to load organizations: {error.message}</p>;
	}

	if (!activeMembership) {
		return <p>You don't currently have access to an organization.</p>;
	}
	return <Outlet />;
}
