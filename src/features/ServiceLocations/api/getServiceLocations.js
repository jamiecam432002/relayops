import supabase from '@/lib/supabase';

export async function getServiceLocations({ organizationId, customerId }) {
	const { data, error } = await supabase
		.from('service_locations')
		.select(
			`
        id, 
        organization_id,
        customer_id,
        name,
        address_line1,
        address_line2,
        city,
        region,
        postal_code,
        country,
        contact_name,
        contact_email,
        contact_phone,
        status,
        notes    
    `,
		)
		.eq('organization_id', organizationId)
		.eq('customer_id', customerId)
		.order('name', { ascending: true });

	if (error) throw error;

	return data ?? [];
}
