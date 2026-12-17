import supabase from '@/lib/supabase';

export async function createCustomer({ organizationId, values }) {
	// cleanup the provided values
	const payload = {
		organization_id: organizationId,
		name: values.name.trim(),
		contact_name: values.contact_name?.trim() || null,
		contact_email: values.contact_email?.trim() || null,
		contact_phone: values.contact_phone?.trim() || null,
		status: values.status,
		notes: values.notes?.trim() || null,
	};

	const { data, error } = await supabase
		.from('customers')
		.insert(payload)
		.select()
		.single();

	if (error) throw error;

	return data;
}
