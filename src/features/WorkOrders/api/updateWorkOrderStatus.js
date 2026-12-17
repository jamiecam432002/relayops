import supabase from '@/lib/supabase';
import { canTransition } from '../config/workOrderTransitions';

export async function updateWorkOrderStatus({
	workOrderId,
	organizationId,
	currentStatus,
	nextStatus,
}) {
	if (!canTransition(currentStatus, nextStatus)) {
		throw new Error(
			`Invalid status transition: ${currentStatus} to ${nextStatus}`,
		);
	}

	const { data, error } = await supabase
		.from('work_orders')
		.update({
			status: nextStatus,
		})
		.eq('id', workOrderId)
		.eq('organization_id', organizationId)
		.eq('status', currentStatus)
		.select()
		.maybeSingle();

	if (error) throw error;

	if (!data) {
		throw new Error(
			'The work order could not be updated. It may have changed or you may no longer have access.',
		);
	}
	return data;
}
