import { getAllowedTransitions } from '../config/workOrderTransitions';
import { WORK_ORDER_STATUS_ACTIONS } from '../config/workOrderStatusActions';
import Button from '../../../ui/Button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '../../../components/ui/dropdown-menu';
import { ChevronDown } from 'lucide-react';

export default function WorkOrderStatusActions({
	status,
	onStatusChange,
	isPending = false,
}) {
	const allowedTransitions = getAllowedTransitions(status);

	if (!allowedTransitions.length) return null;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				render={
					<Button
						type='button'
						disabled={isPending}
						className='flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50'>
						{isPending ? 'Updating...' : 'Change status'}
						<ChevronDown size={16} />
					</Button>
				}></DropdownMenuTrigger>
			<DropdownMenuContent align='end'>
				{allowedTransitions.map((nextStatus) => {
					const action = WORK_ORDER_STATUS_ACTIONS[nextStatus];

					return (
						<DropdownMenuItem
							key={nextStatus}
							disabled={isPending}
							onClick={() => onStatusChange(nextStatus)}
							className={action.destructive ? 'text-red-600' : undefined}>
							{action.label}
						</DropdownMenuItem>
					);
				})}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
