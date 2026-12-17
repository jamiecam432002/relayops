import { useOrganization } from '../../../context/OrganizationProvider';
import {
	useCreateWorkOrder,
	useUpdateWorkOrder,
} from '../hooks/useWorkOrderMutations';

import {
	Dialog,
	DialogContent,
	DialogClose,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '../../../components/ui/dialog';

import WorkOrderForm from './WorkOrderForm';

export default function WorkOrderDialog({ dialog, onClose }) {
	const { activeOrganization } = useOrganization();
	const createMutation = useCreateWorkOrder();
	const updateMutation = useUpdateWorkOrder();

	const isEditing = dialog.mode === 'edit';
	const activeMutation = isEditing ? updateMutation : createMutation;
	const isSaving = createMutation.isPending || updateMutation.isPending;

	async function handleSaveWorkOrder(values) {
		try {
			if (isEditing) {
				await updateMutation.mutateAsync({
					organizationId: activeOrganization?.id,
					workOrderId: dialog.workOrder.id,
					values,
				});
			} else {
				await createMutation.mutateAsync({
					organizationId: activeOrganization?.id,
					values,
				});
			}

			onClose();
		} catch (error) {
			console.error('Failed to create work order:', error);
		}
	}

	function handleClose() {
		if (!isSaving) onClose();
	}

	return (
		<Dialog
			open={true}
			onOpenChange={(open) => {
				if (!open) onClose();
			}}>
			<DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-[600px] bg-white'>
				<DialogHeader>
					<DialogTitle className='mb-5 text-5xl font-bold'>
						{isEditing ? 'Edit Work Order' : 'Create Work Order'}
					</DialogTitle>

					<DialogDescription>
						{isEditing
							? 'Update the Work Order.'
							: 'Add a new work order for your organization.'}
					</DialogDescription>
					<DialogClose className='absolute right-4 top-4 text-2xl'>
						X
					</DialogClose>
				</DialogHeader>

				{activeMutation.isError && (
					<p role='alert' className='text-red-600'>
						Unable to create work order. Please try again.
					</p>
				)}

				<WorkOrderForm
					defaultValues={isEditing ? dialog.workOrder : undefined}
					onSubmit={handleSaveWorkOrder}
					isSubmitting={isSaving}
					onCancel={handleClose}
				/>
			</DialogContent>
		</Dialog>
	);
}
