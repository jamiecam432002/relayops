import AppPageHeader from '../ui/HeaderElements/AppPageHeader';
import AppPageHeading from '../ui/HeaderElements/AppPageHeading';
import AppPageActions from '../ui/HeaderElements/AppPageActions';
import CustomersTable from '../features/Customers/components/CustomersTable';
import CustomersFilters from '../features/Customers/components/CustomersFilters';
import Button from '../ui/Button';

import { useCustomers } from '../features/Customers/hooks/useCustomers';
import { useListFilters } from '../hooks/useListFilters';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

import { useState } from 'react';
import CustomerDialog from '../features/Customers/components/CustomerDialog';

export default function Customers() {
	const [customerDialog, setCustomerDialog] = useState(null);
	const { getFilter, getPage } = useListFilters();
	const search = getFilter('search') ?? '';
	const debouncedSearch = useDebouncedValue(search, 350);

	const { data, isPending, isError, error } = useCustomers({
		search: debouncedSearch,
		page: getPage(),
	});

	function openCreateDialog() {
		setCustomerDialog({ mode: 'create' });
	}

	function openEditDialog(customer) {
		setCustomerDialog({
			mode: 'edit',
			customer,
		});
	}

	function closeCustomerDialog() {
		setCustomerDialog(null);
	}

	return (
		<>
			<AppPageHeader>
				<AppPageHeading>
					<h1>Customers</h1>
					<p className='text-[1.3rem] text-secondary'>
						Manage customer accounts, contacts and service locations.
					</p>
				</AppPageHeading>
				<AppPageActions>
					<Button
						type='button'
						onClick={openCreateDialog}
						variation='primary'
						size='medium'>
						+ Add customer
					</Button>
				</AppPageActions>
			</AppPageHeader>
			<CustomersFilters />
			{isError ? (
				<p role='alert'>Unable to load customers. Please try again.</p>
			) : isPending ? (
				<p>Loading customers...</p>
			) : (
				<CustomersTable
					customers={data?.customers ?? []}
					isPending={isPending}
					onEditCustomer={openEditDialog}
					error={error}
					total={data?.total ?? 0}
					pageSize={data?.pageSize ?? 10}
				/>
			)}
			{customerDialog && (
				<CustomerDialog
					key={
						customerDialog.mode === 'edit'
							? `edit-${customerDialog.customer.id}`
							: 'create'
					}
					dialog={customerDialog}
					onClose={closeCustomerDialog}
				/>
			)}
		</>
	);
}
