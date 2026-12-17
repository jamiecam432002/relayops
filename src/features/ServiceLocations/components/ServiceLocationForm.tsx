import Form from '../../../ui/FormElements/Form';
import FormElement from '../../../ui/FormElements/FormElement';
import ButtonGroup from '../../../ui/ButtonGroup';
import Button from '../../../ui/Button';
import { useForm } from 'react-hook-form';

const EMPTY_LOCATION = {
	name: '',
	address_line1: '',
	address_line2: '',
	city: '',
	region: '',
	postal_code: '',
	country: 'CA',
	contact_name: '',
	contact_email: '',
	contact_phone: '',
	status: 'active',
	notes: '',
};

export default function ServiceLocationForm({
	defaultValues = EMPTY_LOCATION,
	onSubmit,
	onCancel,
	isSubmitting = false,
}) {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting: isFormSubmitting },
	} = useForm({
		defaultValues: {
			...EMPTY_LOCATION,
			...defaultValues,
		},
		mode: 'onBlur',
	});

	const isBusy = isSubmitting || isFormSubmitting;

	async function handleFormSubmit(values) {
		console.log(values);
		await onSubmit({
			...values,
			name: values.name.trim(),
			contact_email: values.contact_email?.trim() ?? '',
		});
	}

	return (
		<Form novalidate onSubmit={handleSubmit(handleFormSubmit)}>
			<FormElement fieldName='name'>
				<input
					{...register('name', {
						required: 'Name is required',
					})}
					id='name'
					type='text'
					className='input-txt'
				/>
				{errors.name && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.name.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='address_line1'>
				<input
					{...register('address_line1', {
						required: 'A valid address is required',
					})}
					id='address_line1'
					type='text'
					className='input-txt'
				/>
				{errors.address_line1 && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.address_line1.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='address_line2'>
				<input
					{...register('address_line2')}
					id='address_line2'
					type='text'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='city'>
				<input
					{...register('city', {
						required: 'City is required',
					})}
					id='city'
					type='text'
					className='input-txt'
				/>
				{errors.city && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.city.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='region'>
				<input
					{...register('region', {
						required: 'Region/province is required',
					})}
					id='region'
					type='text'
					className='input-txt'
				/>
				{errors.region && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.region.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='postal_code'>
				<input
					{...register('postal_code')}
					id='postal_code'
					type='text'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='country'>
				<input
					{...register('country', {
						required: 'Country is required',
					})}
					id='country'
					type='text'
					className='input-txt'
				/>
				{errors.country && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.country.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='contact_name'>
				<input
					{...register('contact_name')}
					id='contact_name'
					type='text'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='contact_email'>
				<input
					{...register('contact_email')}
					id='contact_email'
					type='email'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='contact_phone'>
				<input
					{...register('contact_phone')}
					id='contact_phone'
					type='tel'
					className='input-txt'
				/>
			</FormElement>
			<FormElement fieldName='status'>
				<input
					{...register('status', {
						required: 'Status is required',
					})}
					id='status'
					type='text'
					className='input-txt'
				/>
				{errors.status && (
					<p role='alert' className='text-sm text-red-600'>
						{errors.status.message}
					</p>
				)}
			</FormElement>
			<FormElement fieldName='notes'>
				<textarea
					{...register('notes')}
					id='notes'
					type='text'
					className='input-txt'
				/>
			</FormElement>
			<ButtonGroup>
				<Button variation='secondary' onClick={onCancel} disabled={isBusy}>
					Cancel
				</Button>
				<Button variation='primary' type='submit' disabled={isBusy}>
					{isBusy ? 'Saving...' : 'Save location'}
				</Button>
			</ButtonGroup>
		</Form>
	);
}
