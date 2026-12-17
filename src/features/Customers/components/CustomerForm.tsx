import ButtonGroup from '../../../ui/ButtonGroup';
import Button from '../../../ui/Button';
import Form from '../../../ui/FormElements/Form';
import FormElement from '../../../ui/FormElements/FormElement';
import { useForm, Controller } from 'react-hook-form';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../../../components/ui/select';

const EMPTY_CUSTOMER = {
	name: '',
	contact_name: '',
	contact_email: '',
	contact_phone: '',
	status: 'active',
	notes: '',
};

export default function CustomerForm({
	onSubmit,
	isSubmitting = false,
	defaultValues = EMPTY_CUSTOMER,
	onCancel,
}) {
	const {
		register,
		handleSubmit,
		control,
		formState: { errors, isSubmitting: isFormSubmitting },
	} = useForm({
		defaultValues: {
			...EMPTY_CUSTOMER,
			...defaultValues,
		},
		mode: 'onBlur',
	});

	const isBusy = isSubmitting || isFormSubmitting;

	async function handleFormSubmit(values) {
		await onSubmit({
			...values,
			name: values.name.trim(),
			contact_email: values.contact_email?.trim() ?? '',
		});
	}
	return (
		<Form noValidate onSubmit={handleSubmit(handleFormSubmit)}>
			<FormElement fieldName='name' label='Customer Name'>
				<input
					{...register('name', {
						validate: (value) => {
							const name = value.trim();
							if (!name) {
								return 'Customer name is required!';
							}
							if (name.length < 2) {
								return 'Must contain as least 2 characters';
							}
							if (name.length > 160) {
								return 'Cannot exceed 160 characters!';
							}
							return true;
						},
					})}
					type='text'
					id='name'
					placeholder='e.g. Riverside Apartments'
					className='input-txt'
				/>
				{errors.name && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.name.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='contact_name' label='Contact Name'>
				<input
					{...register('contact_name')}
					placeholder='e.g. Sarah Miller'
					type='text'
					id='contact_name'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='contact_email' label='Contact Email'>
				<input
					{...register('contact_email', {
						validate: (value) =>
							!value?.trim() ||
							/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
							'Enter a valid email address',
					})}
					type='email'
					placeholder='e.g. contact@example.com'
					id='contact_email'
					className='input-txt'
				/>
				{errors.contact_email && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.contact_email.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='contact_phone' label='Contact Phone'>
				<input
					{...register('contact_phone')}
					type='tel'
					placeholder='(416) 555-0123'
					id='contact_phone'
					className='input-txt'
				/>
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
								<SelectItem value='active'>Active</SelectItem>
								<SelectItem value='inactive'>Inactive</SelectItem>
							</SelectContent>
						</Select>
					)}
				/>
			</FormElement>
			<FormElement fieldName='notes' label='Notes'>
				<textarea {...register('notes')} id='notes' className='input-txt' />
			</FormElement>
			<ButtonGroup>
				<Button variation='secondary' onClick={onCancel} disabled={isBusy}>
					Cancel
				</Button>
				<Button variation='primary' type='submit' disabled={isBusy}>
					{isBusy ? 'Saving...' : 'Save customer'}
				</Button>
			</ButtonGroup>
		</Form>
	);
}
