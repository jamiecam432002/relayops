import supabase from '@/lib/supabase';
import { isValidUUID } from '@/utils/isValidUUID';

export async function getWorkOrder({ workOrderId, organizationId }) {
	if (!isValidUUID(workOrderId)) return null;

	const { data, error } = await supabase
		.from('work_orders')
		.select('*')
		.eq('id', workOrderId)
		.eq('organization_id', organizationId)
		.maybeSingle();

	if (error) throw error;
	return data;
}
