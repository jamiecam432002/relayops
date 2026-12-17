import supabase from '@/lib/supabase';
import { toTimestamp } from '@/lib/utils';

export async function createWorkOrder({ organizationId, values }) {
	if (!organizationId) {
		throw new Error('Organization is required');
	}

	if (!values.customer_id || !values.location_id) {
		throw new Error('Customer and location are required!');
	}

	const start = toTimestamp(values.scheduled_start);
	const end = toTimestamp(values.scheduled_end);

	if (Boolean(start) !== Boolean(end)) {
		throw new Error('Provide both scheduled dates or leave both empty');
	}

	if (start && end && new Date(end) <= new Date(start)) {
		throw new Error('Scheduled end must be AFTER scheduled start!');
	}

	const payload = {
		organization_id: organizationId,
		customer_id: values.customer_id,
		location_id: values.location_id,
		title: values.title.trim(),
		description: values.description?.trim() || null,
		status: values.status,
		priority: values.priority,
		scheduled_start: start,
		scheduled_end: end,
	};

	const { data, error } = await supabase
		.from('work_orders')
		.insert(payload)
		.select()
		.single();

	if (error) throw error;

	return data;
}
