import { useState } from 'react';
import WorkOrderStatusActions from '../features/WorkOrders/components/WorkOrderStatusActions';
import { useParams } from 'react-router';
import { useWorkOrder } from '../features/WorkOrders/hooks/useWorkOrders';
import { useUpdateWorkOrderStatus } from '../features/WorkOrders/hooks/useWorkOrderMutations';
import ConfirmationDialog from '../ui/ConfirmationDialog';
import { WORK_ORDER_STATUS_ACTIONS } from '../features/WorkOrders/config/workOrderStatusActions';

export default function WorkOrderDetails() {
	const [pendingTransition, setPendingTransition] = useState(null);
	const { workOrderId } = useParams();
	const {
		data: workOrder,
		isPending,
		isError,
		error,
	} = useWorkOrder(workOrderId);

	const {
		mutate: changeStatus,
		isPending: isUpdatingStatus,
		error: statusError,
		reset: resetStatusMutation,
	} = useUpdateWorkOrderStatus();

	if (isPending) {
		return <p>Loading work order...</p>;
	}

	if (isError) {
		return <p role='alert'>{error.message}.</p>;
	}

	if (!workOrder) {
		return <p>Work order not found.</p>;
	}
	const pendingAction = pendingTransition
		? WORK_ORDER_STATUS_ACTIONS[pendingTransition.nextStatus]
		: null;
	const isTransitionCurrent =
		pendingTransition?.workOrderId === workOrder.id &&
		pendingTransition?.organizationId === workOrder.organization_id &&
		pendingTransition?.currentStatus === workOrder.status;

	function handleStatusChange(nextStatus) {
		if (isUpdatingStatus) return;
		resetStatusMutation();
		const action = WORK_ORDER_STATUS_ACTIONS[nextStatus];
		const transition = {
			workOrderId: workOrder.id,
			organizationId: workOrder.organization_id,
			currentStatus: workOrder.status,
			nextStatus,
		};

		if (action.confirmation) {
			setPendingTransition(transition);
			return;
		}
		executeStatusChange(transition);
	}

	function executeStatusChange(transition) {
		if (isUpdatingStatus) return;
		if (
			transition.workOrderId !== workOrder.id ||
			transition.organizationId !== workOrder.organization_id ||
			transition.currentStatus !== workOrder.status
		) {
			setPendingTransition(null);
			return;
		}
		changeStatus(transition, {
			onSuccess: () => {
				setPendingTransition(null);
			},
		});
	}

	function handleDialogOpenChange(open) {
		if (!open && !isUpdatingStatus) {
			setPendingTransition(null);
			resetStatusMutation();
		}
	}

	return (
		<>
			<h1>{workOrder.title}</h1>
			<p>Status: {workOrder.status}</p>
			<WorkOrderStatusActions
				status={workOrder.status}
				onStatusChange={handleStatusChange}
				isPending={isUpdatingStatus}
			/>
			{pendingAction && (
				<ConfirmationDialog
					open={isTransitionCurrent || isUpdatingStatus}
					onOpenChange={handleDialogOpenChange}
					title={pendingAction.confirmation.title}
					description={pendingAction.confirmation.description}
					confirmLabel={pendingAction.confirmation.confirmLabel}
					destructive={pendingAction.destructive}
					isPending={isUpdatingStatus}
					error={statusError?.message}
					onConfirm={() => executeStatusChange(pendingTransition)}
				/>
			)}

			{statusError && (!pendingTransition || !isTransitionCurrent) && (
				<p role='alert' className='text-red-600'>
					{statusError.message}
				</p>
			)}

			<pre>{JSON.stringify(workOrder, null, 2)}</pre>
		</>
	);
}
