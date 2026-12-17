import supabase from '@/lib/supabase';

export async function getCustomerOptions(organizationId) {
	const { data, error } = await supabase
		.from('customers')
		.select('id, name')
		.eq('organization_id', organizationId)
		.eq('status', 'active')
		.order('name');

	if (error) throw error;
	return data ?? [];
}
