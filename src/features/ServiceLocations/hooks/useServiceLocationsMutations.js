import { useAuth } from '@/context/AuthProvider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createServiceLocation } from '../api/createServiceLocation';
import { updateServiceLocation } from '../api/updateServiceLocation';

export function useCreateServiceLocation() {
	const queryClient = useQueryClient();
	const { user } = useAuth();

	return useMutation({
		mutationFn: ({ organizationId, customerId, values }) =>
			createServiceLocation({ organizationId, customerId, values }),
		onSuccess: async (createdLocation, { organizationId, customerId }) => {
			await queryClient.invalidateQueries({
				queryKey: ['serviceLocations', user?.id, organizationId, customerId],
			});
		},
	});
}

export function useUpdateServiceLocation() {
	const queryClient = useQueryClient();
	const { user } = useAuth();

	return useMutation({
		mutationFn: ({ organizationId, customerId, locationId, values }) =>
			updateServiceLocation({ organizationId, customerId, locationId, values }),
		onSuccess: async (updatedLocation, { organizationId, customerId }) => {
			await queryClient.invalidateQueries({
				queryKey: ['serviceLocations', user?.id, organizationId, customerId],
			});
		},
	});
}
