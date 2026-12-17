import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCustomer } from '../api/createCustomer';
import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import { updateCustomer } from '../api/updateCustomer';

export function useCreateCustomer() {
	const queryClient = useQueryClient();

	const { user } = useAuth();
	const { activeOrganization } = useOrganization();
	const organizationId = activeOrganization?.id;

	return useMutation({
		mutationFn: (values) => createCustomer({ organizationId, values }),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: ['customers', user?.id, organizationId],
			});
		},
	});
}

export function useUpdateCustomer() {
	const queryClient = useQueryClient();

	const { user } = useAuth();
	const { activeOrganization } = useOrganization();
	const organizationId = activeOrganization?.id;

	return useMutation({
		mutationFn: ({ customerId, values }) =>
			updateCustomer({ organizationId, customerId, values }),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: ['customers', user?.id, organizationId],
			});
		},
	});
}
