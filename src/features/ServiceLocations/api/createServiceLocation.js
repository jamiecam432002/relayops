import supabase from '@/lib/supabase';

export async function createServiceLocation({
	organizationId,
	customerId,
	values,
}) {
	if (!organizationId || !customerId)
		throw new Error('Organization and customer are required!');

	const payload = {
		organization_id: organizationId,
		customer_id: customerId,

		name: values.name.trim(),
		address_line1: values.address_line1.trim(),
		address_line2: values.address_line2.trim(),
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
	console.log(payload);

	const { data, error } = await supabase
		.from('service_locations')
		.insert(payload)
		.select()
		.single();

	if (error) throw error;

	return data;
}
