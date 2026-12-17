import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { getWorkOrders } from '../api/getWorkOrders';
import { useQuery } from '@tanstack/react-query';
import { getWorkOrder } from '../api/getWorkOrder';

export function useWorkOrders({
	search = '',
	status = 'all',
	priority = 'all',
	page = 1,
} = {}) {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();

	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: [
			'workOrders',
			user?.id,
			organizationId,
			{ search, status, priority, page },
		],
		queryFn: () =>
			getWorkOrders({ organizationId, search, status, priority, page }),
		enabled: Boolean(user?.id && organizationId),
		staleTime: 30_000,
	});
}

export function useWorkOrder(workOrderId) {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();

	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: ['workOrder', user?.id, organizationId, workOrderId],
		queryFn: () => getWorkOrder({ workOrderId, organizationId }),
		enabled: Boolean(user?.id && organizationId && workOrderId),
	});
}
