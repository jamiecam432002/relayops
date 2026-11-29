import { useQuery } from '@tanstack/react-query';
import { getMemberships } from './getMemberships';

export function useMemberships(userId) {
	return useQuery({
		queryKey: ['memberships', userId],
		queryFn: () => getMemberships(userId),
		enabled: Boolean(userId),
	});
}
