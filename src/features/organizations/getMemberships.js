import supabase from '@/lib/supabase';

export async function getMemberships(userId) {
	const { data, error } = await supabase
		.from('organization_memberships')
		.select(`id, organization_id, role, status, organizations (id, name)`)
		.eq('user_id', userId)
		.eq('status', 'active')
		.order('created_at', { ascending: true });
	if (error) throw error;

	return data;
}
