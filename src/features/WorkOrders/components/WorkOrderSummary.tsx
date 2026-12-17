import SummaryCard from '../../../ui/SummaryCard';
import { formatDateTime } from '../../../util/formatDateTime';

export default function WorkOrderSummary({ workOrder }) {
	return (
		<SummaryCard title='Order Summary'>
			<SummaryCard.Item label='Customer'>
				{workOrder.customer_id}
			</SummaryCard.Item>
			<SummaryCard.Item label='Location'>
				{workOrder.location_id}
			</SummaryCard.Item>
			<SummaryCard.Item label='Technician'>TECH: TO DO</SummaryCard.Item>
			<SummaryCard.Item label='Scheduled'>
				{workOrder.scheduled_start
					? formatDateTime(workOrder.scheduled_start)
					: 'Not scheduled'}
			</SummaryCard.Item>
			<SummaryCard.Item label='Priority'>PRIORITY: TO DO</SummaryCard.Item>
		</SummaryCard>
	);
}
