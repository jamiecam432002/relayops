import supabase from '@/lib/supabase';

export async function getCustomer({ organizationId, customerId }) {
	const { data, error } = await supabase
		.from('customers')
		.select(
			`
            id,
            organization_id,
            name,
            contact_name,
            contact_email,
            contact_phone,
            status,
            notes,
            created_at,
            updated_at    
    `,
		)
		.eq('organization_id', organizationId)
		.eq('id', customerId)
		.maybeSingle();

	if (error) throw error;
	return data ?? null;
}
