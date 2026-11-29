import { useAuth } from '@/context/AuthProvider';
import { useOrganization } from '@/context/OrganizationProvider';
import supabase from '@/lib/supabase';
import { useQuery } from '@tanstack/react-query';

export function useVisibleTeamMembers() {
	const { user } = useAuth();
	const { activeOrganization } = useOrganization();

	const organizationId = activeOrganization?.id;

	return useQuery({
		queryKey: ['team', user?.id, organizationId],
		queryFn: async () => {
			const { data, error } = await supabase
				.from('organization_memberships')
				.select('id, user_id, role, status')
				.eq('organization_id', organizationId)
				.order('created_at', { ascending: true });
			if (error) throw error;

			return data;
		},
		enabled: Boolean(user?.id && organizationId),
	});
}
