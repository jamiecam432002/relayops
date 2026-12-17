import supabase from '@/lib/supabase';

export async function updateServiceLocation({
	organizationId,
	customerId,
	locationId,
	values,
}) {
	if (!organizationId || !customerId || !locationId) {
		throw new Error('Missing location ownership information');
	}

	const payload = {
		name: values.name.trim(),
		address_line1: values.address_line1.trim(),
		address_line2: values.address_line2?.trim() || null,
		city: values.city.trim(),
		region: values.region.trim(),
		postal_code: values.postal_code?.trim() || null,
		country: values.country,

		contact_name: values.contact_name?.trim() || null,
		contact_email: values.contact_email?.trim() || null,
		contact_phone: values.contact_phone?.trim() || null,

		status: values.status,
		notes: values.notes?.trim() || null,
	};

	const { data, error } = await supabase
		.from('service_locations')
		.update(payload)
		.eq('id', locationId)
		.eq('organization_id', organizationId)
		.eq('customer_id', customerId)
		.select()
		.single();
	if (error) throw error;

	return data;
}
