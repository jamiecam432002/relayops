import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { getCustomers } from '../api/getCustomers';
import { getCustomer } from '../api/getCustomer';
import { useQuery } from '@tanstack/react-query';

export function useCustomers({
	search = '',
	status = 'all',
	page = 1,
	sort = 'name_asc',
}) {
	const { user } = useAuth();
	const { activeOrganization, role } = useOrganization();
	const organizationId = activeOrganization?.id;
	const canRead = role === 'admin' || role === 'dispatcher';

	return useQuery({
		queryKey: [
			'customers',
			user?.id,
			organizationId,
			role,
			{ search, status, page, sort },
		],
		queryFn: () =>
			getCustomers({
				organizationId,
				search,
				status,
				page,
				sort,
			}),
		enabled: Boolean(user?.id && organizationId && canRead),
		staleTime: 30_000,
	});
}

export function useCustomer(customerId) {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();

	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: ['customers', user?.id, organizationId, 'detail', customerId],
		queryFn: () => getCustomer({ organizationId, customerId }),
		enabled: Boolean(user?.id && organizationId && customerId),
		staleTime: 30_000,
	});
}
