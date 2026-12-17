import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { getCustomerOptions } from '../api/getCustomerOptions';
import { useQuery } from '@tanstack/react-query';

export function useCustomerOptions() {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();
	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: ['customerOptions', user?.id, organizationId],
		queryFn: () => getCustomerOptions(organizationId),
		enabled: Boolean(user?.id && organizationId),
		staleTime: 60_000,
	});
}
