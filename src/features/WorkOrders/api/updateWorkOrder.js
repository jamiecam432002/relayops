import supabase from '@/lib/supabase';
import { toTimestamp } from '@/lib/utils';

export async function updateWorkOrder({ organizationId, workOrderId, values }) {
	console.log('Work order ID:', workOrderId);
	if (!organizationId || !workOrderId) {
		throw new Error('Missing work order identity');
	}

	if (!values.customer_id || !values.location_id) {
		throw new Error('Customer and location are required!');
	}

	const scheduledStart = toTimestamp(values.scheduled_start);
	const scheduledEnd = toTimestamp(values.scheduled_end);

	if (Boolean(scheduledStart) !== Boolean(scheduledEnd)) {
		throw new Error('Provide both scheduled dates or neither');
	}

	if (
		scheduledStart &&
		scheduledEnd &&
		new Date(scheduledEnd) <= new Date(scheduledStart)
	) {
		throw new Error('Scheduled end must be after scheduled start');
	}

	const payload = {
		customer_id: values.customer_id,
		location_id: values.location_id,
		title: values.title.trim(),
		description: values.description?.trim() || null,
		status: values.status,
		priority: values.priority,
		scheduled_start: scheduledStart,
		scheduled_end: scheduledEnd,
	};

	const { data, error } = await supabase
		.from('work_orders')
		.update(payload)
		.eq('id', workOrderId)
		.eq('organization_id', organizationId)
		.select()
		.single();

	if (error) throw error;

	return data;
}
