import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { getServiceLocations } from '../api/getServiceLocations';

export function useServiceLocations(customerId) {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();
	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: ['serviceLocations', user?.id, organizationId, customerId],
		queryFn: () => getServiceLocations({ organizationId, customerId }),
		enabled: Boolean(user?.id && organizationId && customerId),
		staleTime: 30_000,
	});
}
