import StatusBadge from '../../../ui/StatusBadge';
import DataTable from '../../../ui/TableElements/DataTable';
import {
	workorderStatusConfig,
	workorderPriorityConfig,
} from '../../../ui/Badge/workorderBadgeConfig';
import ButtonGroup from '../../../ui/ButtonGroup';
import { formatDateTime } from '../../../utils/formatDateTime';

export default function WorkOrdersTableRow({ workorder, onEdit }) {
	return (
		<DataTable.Row>
			<td role='cell' className='px-6 py-4 text-secondary font-semibold'>
				{workorder.title}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{workorder.customer?.name}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{workorder.location?.name}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				<StatusBadge status={workorder.status} config={workorderStatusConfig} />
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				<StatusBadge
					status={workorder.priority}
					config={workorderPriorityConfig}
				/>
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{formatDateTime(workorder.scheduled_start) ?? '-'}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				<ButtonGroup className='mt-0'>
					<button onClick={onEdit}>Edit Work Order</button>
				</ButtonGroup>
			</td>
		</DataTable.Row>
	);
}
