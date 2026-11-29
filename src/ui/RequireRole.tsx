import { Navigate, Outlet } from 'react-router';
import { useOrganization } from '../context/OrganizationProvider';
import { canAccess } from '../config/permissions';

export default function RequireRole({ allowedRoles }) {
	const { role, isLoading, error } = useOrganization();

	if (isLoading) {
		return <p>Checking permissions...</p>;
	}

	if (error) {
		return <p>Unable to verify permissions.</p>;
	}

	if (!canAccess(role, allowedRoles)) {
		return <Navigate to='/access-denied' replace />;
	}

	return <Outlet />;
}
