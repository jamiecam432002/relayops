import {
	Dialog,
	DialogContent,
	DialogClose,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog';
import {
	useCreateCustomer,
	useUpdateCustomer,
} from '../hooks/useCustomerMutations';
import CustomerForm from './CustomerForm';

export default function CustomerDialog({ dialog, onClose }) {
	const createMutation = useCreateCustomer();
	const updateMutation = useUpdateCustomer();

	const isEditing = dialog.mode === 'edit';

	const activeMutation = isEditing ? updateMutation : createMutation;

	const isSaving = createMutation.isPending || updateMutation.isPending;

	async function handleSaveCustomer(values) {
		try {
			if (isEditing) {
				await updateMutation.mutateAsync({
					customerId: dialog.customer.id,
					values,
				});
			} else {
				await createMutation.mutateAsync(values);
			}
			onClose();
		} catch (error) {
			console.error('Failed to save customer:', error);
		}
	}

	function handleClose() {
		if (!isSaving) onClose();
	}
	return (
		<Dialog
			open={true}
			onOpenChange={(open) => {
				if (!open) handleClose();
			}}>
			<DialogContent className='max-h-[90vh] overflow-y-auto sm:max-w-[600px] bg-white'>
				<DialogHeader>
					<DialogTitle className='mb-5 text-5xl font-bold'>
						{isEditing ? 'Edit Customer' : 'Create Customer'}
					</DialogTitle>

					<DialogDescription>
						{isEditing
							? "Update the customer's information."
							: 'Add a new customer to your organization.'}
					</DialogDescription>
					<DialogClose className='absolute right-4 top-4 text-2xl'>
						X
					</DialogClose>
				</DialogHeader>

				{activeMutation.isError && (
					<p role='alert' className='text-red-600'>
						Unable to save customer. Please try again.
					</p>
				)}

				<CustomerForm
					defaultValues={isEditing ? dialog.customer : undefined}
					onSubmit={handleSaveCustomer}
					isSubmitting={isSaving}
					onCancel={handleClose}
				/>
			</DialogContent>
		</Dialog>
	);
}
