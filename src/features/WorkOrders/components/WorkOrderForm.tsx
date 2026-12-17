import { useForm, Controller, useWatch } from 'react-hook-form';
import { useCustomerOptions } from '../../Customers/hooks/useCustomerOptions';
import { useServiceLocations } from '../../ServiceLocations/hooks/useServiceLocations';
import Button from '../../../ui/Button';
import ButtonGroup from '../../../ui/ButtonGroup';
import Form from '../../../ui/FormElements/Form';
import FormElement from '../../../ui/FormElements/FormElement';
import {
	Select,
	SelectContent,
	SelectTrigger,
	SelectValue,
	SelectItem,
} from '../../../components/ui/select';
import { toDateTimeLocal } from '../../../lib/utils';

const EMPTY_WORK_ORDER = {
	title: '',
	description: '',
	customer_id: '',
	location_id: '',
	status: 'new',
	priority: 'normal',
	scheduled_start: '',
	scheduled_end: '',
};

export default function WorkOrderForm({
	onSubmit,
	onCancel,
	isSubmitting,
	defaultValues = EMPTY_WORK_ORDER,
}) {
	const {
		data: customers = [],
		isPending: areCustomersPending,
		isError: isCustomersError,
	} = useCustomerOptions();

	const {
		register,
		control,
		handleSubmit,
		resetField,
		formState: { errors },
	} = useForm({
		defaultValues: {
			...EMPTY_WORK_ORDER,
			...defaultValues,
			scheduled_start: toDateTimeLocal(defaultValues.scheduled_start),
			scheduled_end: toDateTimeLocal(defaultValues.scheduled_end),
		},
		mode: 'onBlur',
	});

	const selectedCustomerId = useWatch({
		control,
		name: 'customer_id',
	});

	const {
		data: locations = [],
		isPending: areLocationsPending,
		isError: isLocationsError,
	} = useServiceLocations(selectedCustomerId);

	async function handleFormSubmit(values) {
		await onSubmit({
			...values,
		});
	}
	return (
		<Form noValidate onSubmit={handleSubmit(handleFormSubmit)}>
			<FormElement fieldName='title' label='Service title'>
				<input
					type='text'
					id='title'
					className='input-txt'
					{...register('title', {
						validate: (value) => {
							const title = value.trim();
							if (!title) {
								return 'A valid service title is required!';
							}
							if (title.length < 3) {
								return 'Must contain at least 3 characters!';
							}
							if (title.length > 160) {
								return 'Cannot exceed 160 characters!';
							}
							return true;
						},
					})}
				/>
				{errors.title && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.title.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='description' label='Issue description'>
				<input
					type='text'
					id='description'
					className='input-txt'
					{...register('description', {
						required: 'A description of the service request is required',
					})}
				/>
				{errors.description && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.description.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='customer_id' label='Customer'>
				<Controller
					name='customer_id'
					control={control}
					rules={{ required: 'Please select a customer' }}
					render={({ field }) => (
						<Select
							value={field.value}
							onValueChange={(customerId) => {
								field.onChange(customerId);
								resetField('location_id', {
									defaultValue: '',
								});
							}}
							disabled={areCustomersPending || isSubmitting}>
							<SelectTrigger className='border-grey-200 bg-white w-[230px] rounded-md border px-4 py-8 font-semibold shadow-sm [&_svg]:h-[2rem] [&_svg]:w-[2rem]'>
								<SelectValue placeholder='Choose a customer' />
							</SelectTrigger>
							<SelectContent>
								{customers.map((customer) => (
									<SelectItem key={customer.id} value={customer.id}>
										{customer.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					)}
				/>
				{errors.customer_id && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.customer_id.message}
					</p>
				)}

				{isCustomersError && (
					<p role='alert' className='text-sm text-red-600'>
						Unable to load customers.
					</p>
				)}
			</FormElement>
			<FormElement fieldName='location_id' label='Service Location'>
				<Controller
					name='location_id'
					control={control}
					rules={{ required: 'Please select a service location' }}
					render={({ field }) => (
						<Select
							value={field.value}
							onValueChange={field.onChange}
							disabled={
								!selectedCustomerId ||
								areLocationsPending ||
								isLocationsError ||
								locations.length === 0 ||
								isSubmitting
							}>
							<SelectTrigger className='border-grey-200 bg-white w-[230px] rounded-md border px-4 py-8 font-semibold shadow-sm [&_svg]:h-[2rem] [&_svg]:w-[2rem]'>
								<SelectValue
									placeholder={
										!selectedCustomerId
											? 'Select a customer first'
											: 'Choose a service location'
									}
								/>
							</SelectTrigger>
							<SelectContent>
								{locations.map((location) => (
									<SelectItem key={location.id} value={location.id}>
										{location.name}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					)}
				/>
				{errors.location_id && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.location_id.message}
					</p>
				)}

				{selectedCustomerId &&
					!areLocationsPending &&
					!isLocationsError &&
					locations.length === 0 && (
						<p className='text-sm text-red-600'>
							This customer has no service locations yet.
						</p>
					)}

				{selectedCustomerId && isLocationsError && (
					<p role='alert' className='text-sm text-red-600'>
						Unable to load service locations.
					</p>
				)}
			</FormElement>
			<FormElement fieldName='status' label='Status'>
				<Controller
					name='status'
					control={control}
					rules={{ required: 'Status is required' }}
					render={({ field }) => (
						<Select value={field.value} onValueChange={field.onChange}>
							<SelectTrigger
								id='status'
								aria-invalid={!!errors.status}
								onBlur={field.onBlur}>
								<SelectValue placeholder='Select status' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='new'>New</SelectItem>
								<SelectItem value='scheduled'>Scheduled</SelectItem>
								<SelectItem value='in_progress'>In Progress</SelectItem>
								<SelectItem value='on_hold'>On Hold</SelectItem>
								<SelectItem value='cancelled'>Cancelled</SelectItem>
								<SelectItem value='completed'>Completed</SelectItem>
							</SelectContent>
						</Select>
					)}
				/>
			</FormElement>
			<FormElement fieldName='priority' label='Priority'>
				<Controller
					name='priority'
					control={control}
					rules={{ required: 'Priority is required' }}
					render={({ field }) => (
						<Select value={field.value} onValueChange={field.onChange}>
							<SelectTrigger
								id='priority'
								aria-invalid={!!errors.priority}
								onBlur={field.onBlur}>
								<SelectValue placeholder='Select priority' />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='low'>Low</SelectItem>
								<SelectItem value='normal'>Normal</SelectItem>
								<SelectItem value='high'>High</SelectItem>
								<SelectItem value='urgent'>Urgent</SelectItem>
							</SelectContent>
						</Select>
					)}
				/>
			</FormElement>
			<FormElement fieldName='scheduled_start' label='Start Date'>
				<input
					type='datetime-local'
					id='scheduled_start'
					{...register('scheduled_start')}
				/>
			</FormElement>
			<FormElement fieldName='scheduled_end' label='End Date'>
				<input
					type='datetime-local'
					id='scheduled_end'
					{...register('scheduled_end')}
				/>
			</FormElement>
			<ButtonGroup>
				<Button variation='secondary'>Cancel</Button>
				<Button variation='primary' type='submit'>
					Save work order
				</Button>
			</ButtonGroup>
		</Form>
	);
}
