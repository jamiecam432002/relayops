import { useState } from 'react';
import { useParams } from 'react-router';
import { useCustomer } from '../features/Customers/hooks/useCustomers';
import { useServiceLocations } from '../features/ServiceLocations/hooks/useServiceLocations';
import ServiceLocationsList from '../features/ServiceLocations/components/ServiceLocationsList';
import ServiceLocationDialog from '../features/ServiceLocations/components/ServiceLocationDialog';
import Button from '../ui/Button';
import { useOrganization } from '../context/OrganizationProvider';
import AppPageHeader from '../ui/HeaderElements/AppPageHeader';
import AppPageHeading from '../ui/HeaderElements/AppPageHeading';
import AppPageActions from '../ui/HeaderElements/AppPageActions';
import EntityTabs from '../ui/EntityTabs';
import CustomerSummary from '../features/Customers/components/CustomerSummary';
import CustomerTabs from '../features/Customers/components/CustomerTabs';

export default function CustomerDetails() {
	const { activeOrganization } = useOrganization();
	const [locationDialog, setLocationDialog] = useState(null);
	const { customerId } = useParams();
	const {
		data: customer,
		isPending: isCustomerPending,
		isError: isCustomerError,
	} = useCustomer(customerId);
	const locationsQuery = useServiceLocations(customerId);

	const {
		data: locations = [],
		isPending: areLocationsPending,
		isError: isLocationsError,
	} = locationsQuery;

	function openCreateDialog() {
		setLocationDialog({ mode: 'create' });
	}
	function openEditDialog(location) {
		setLocationDialog({
			mode: 'edit',
			location,
		});
	}
	function closeLocationDialog() {
		setLocationDialog(false);
	}

	if (isCustomerError || isLocationsError) {
		return <p>Unable to load customer information.</p>;
	}

	if (isCustomerPending || areLocationsPending) {
		return <p>Loading customer information...</p>;
	}

	if (!customer) {
		return <p>Customer not found or access denied.</p>;
	}

	return (
		<>
			<AppPageHeader>
				<AppPageHeading>
					<h1>{customer.name}</h1>
				</AppPageHeading>
				<AppPageActions>
					<Button
						type='button'
						onClick={openCreateDialog}
						variation='secondary'
						size='medium'>
						Edit customer
					</Button>
				</AppPageActions>
			</AppPageHeader>
			<div className='flex gap-4 mt-5'>
				<CustomerSummary customer={customer} className='flex-[0_0_40%]' />
				<CustomerTabs className='flex-1' />
			</div>

			<h2>Service Locations</h2>
			<ServiceLocationsList
				locations={locations}
				onEditLocation={openEditDialog}
			/>
			<Button onClick={openCreateDialog}>+ Add service location</Button>
			{locationDialog && (
				<ServiceLocationDialog
					customerId={customerId}
					dialog={locationDialog}
					onClose={closeLocationDialog}
				/>
			)}
		</>
	);
}
