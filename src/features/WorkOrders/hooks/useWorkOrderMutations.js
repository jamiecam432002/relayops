import { useAuth } from '@/context/AuthProvider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createWorkOrder } from '../api/createWorkOrder';
import { updateWorkOrder } from '../api/updateWorkOrder';
import { useOrganization } from '@/context/OrganizationProvider';
import { updateWorkOrderStatus } from '../api/updateWorkOrderStatus';
import { toast } from 'sonner';

export function useCreateWorkOrder() {
	const queryClient = useQueryClient();
	const { user } = useAuth();

	return useMutation({
		mutationFn: ({ organizationId, values }) =>
			createWorkOrder({ organizationId, values }),
		onSuccess: async (createdWorkOrder, { organizationId }) => {
			await queryClient.invalidateQueries({
				queryKey: ['workOrders', user?.id, organizationId],
			});
		},
	});
}

export function useUpdateWorkOrder() {
	const queryClient = useQueryClient();
	const { user } = useAuth();

	return useMutation({
		mutationFn: ({ organizationId, workOrderId, values }) =>
			updateWorkOrder({ organizationId, workOrderId, values }),
		onSuccess: async (updatedWorkOrder, { organizationId }) => {
			await queryClient.invalidateQueries({
				queryKey: ['workOrders', user?.id, organizationId],
			});
		},
	});
}

export function useUpdateWorkOrderStatus() {
	const queryClient = useQueryClient();

	const { user } = useAuth();
	const { activeOrganization } = useOrganization();
	const organizationId = activeOrganization?.id;

	return useMutation({
		mutationFn: ({ workOrderId, currentStatus, nextStatus }) =>
			updateWorkOrderStatus({
				workOrderId,
				organizationId,
				currentStatus,
				nextStatus,
			}),

		onSettled: async (data, error, variables) => {
			await Promise.all([
				queryClient.invalidateQueries({
					queryKey: ['workOrders', user?.id, organizationId],
				}),
				queryClient.invalidateQueries({
					queryKey: [
						'workOrder',
						user?.id,
						organizationId,
						variables.workOrderId,
					],
				}),
			]);
		},
		onSuccess: () => {
			toast.success('Work order status updated.');
		},
		onError: () => {
			toast.error('Unable to update work order status.');
		},
	});
}
