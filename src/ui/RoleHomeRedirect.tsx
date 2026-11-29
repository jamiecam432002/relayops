import { Navigate } from 'react-router';
import { useOrganization } from '../context/OrganizationProvider';

import { getLandingRoute } from '../config/permissions';

export default function RoleHomeRedirect() {
	const { role } = useOrganization();

	return <Navigate to={getLandingRoute(role)} replace />;
}
