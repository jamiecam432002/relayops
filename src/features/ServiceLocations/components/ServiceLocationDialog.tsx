import {
	useCreateServiceLocation,
	useUpdateServiceLocation,
} from '../hooks/useServiceLocationsMutations';
import { useOrganization } from '../../../context/OrganizationProvider';
import {
	Dialog,
	DialogContent,
	DialogClose,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '../../../components/ui/dialog';
import ServiceLocationForm from './ServiceLocationForm';

export default function ServiceLocationDialog({ dialog, onClose, customerId }) {
	const createMutation = useCreateServiceLocation();
	const updateMutation = useUpdateServiceLocation();
	const isEditing = dialog.mode === 'edit';
	const { activeOrganization } = useOrganization();

	async function handleSaveLocation(values) {
		try {
			if (dialog.mode === 'edit') {
				await updateMutation.mutateAsync({
					organizationId: activeOrganization?.id,
					customerId,
					locationId: dialog.location.id,
					values,
				});
			} else {
				await createMutation.mutateAsync({
					organizationId: activeOrganization?.id,
					customerId,
					values,
				});
			}

			onClose();
		} catch (error) {
			console.error('unable to create service location', error);
		}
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
						{isEditing ? 'Edit Service Location' : 'Create Service Location'}
					</DialogTitle>

					<DialogDescription>
						{isEditing
							? 'Update an existing service location.'
							: 'Add a new service location.'}
					</DialogDescription>
					<DialogClose className='absolute right-4 top-4 text-2xl'>
						X
					</DialogClose>
				</DialogHeader>

				{createMutation.isError && (
					<p role='alert' className='text-red-600'>
						Unable to create service location. Please try again.
					</p>
				)}

				<ServiceLocationForm
					defaultValues={isEditing ? dialog.location : undefined}
					onSubmit={handleSaveLocation}
					isSubmitting={createMutation.isPending}
					onCancel={onClose}
				/>
			</DialogContent>
		</Dialog>
	);
}
