import AppPageHeader from '../ui/HeaderElements/AppPageHeader';
import AppPageHeading from '../ui/HeaderElements/AppPageHeading';
import AppPageActions from '../ui/HeaderElements/AppPageActions';
import WorkOrdersTable from '../features/WorkOrders/components/WorkOrdersTable';
import WorkOrdersFilters from '../features/WorkOrders/components/WorkOrdersFilters';
import Button from '../ui/Button';
import { useWorkOrders } from '../features/WorkOrders/hooks/useWorkOrders';
import { useListFilters } from '../hooks/useListFilters';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useState } from 'react';
import WorkOrderDialog from '../features/WorkOrders/components/WorkOrderDialog';

export default function WorkOrders() {
	const [workOrderDialog, setWorkOrderDialog] = useState(null);

	const { getFilter, getPage } = useListFilters();
	const search = getFilter('search') ?? '';
	const status = getFilter('status') ?? 'all';
	const priority = getFilter('priority') ?? 'all';
	const page = getPage();
	const debouncedSearch = useDebouncedValue(search, 350);

	const { data, isPending, isError, error } = useWorkOrders({
		search: debouncedSearch,
		status,
		priority,
		page,
	});

	function openCreateDialog() {
		setWorkOrderDialog({ mode: 'create' });
	}
	function openEditDialog(workOrder) {
		setWorkOrderDialog({
			mode: 'edit',
			workOrder,
		});
	}

	function closeWorkOrderDialog(workOrder) {
		setWorkOrderDialog(null);
	}

	return (
		<>
			<AppPageHeader>
				<AppPageHeading>
					<h1>Work Orders</h1>
					<p className='text-[1.3rem] text-secondary'>
						Schedule work orders, assign technicians, and manage your team's
						workload.
					</p>
				</AppPageHeading>
				<AppPageActions>
					<Button
						type='button'
						onClick={openCreateDialog}
						variation='primary'
						size='medium'>
						+ New work order
					</Button>
				</AppPageActions>
			</AppPageHeader>
			<WorkOrdersFilters />
			{isError ? (
				<p role='alert'>Unable to load work orders. Please try again.</p>
			) : isPending ? (
				<p>Loading work orders...</p>
			) : (
				<WorkOrdersTable
					workOrders={data?.workOrders ?? []}
					error={error}
					total={data?.total ?? 0}
					pageSize={data?.pageSize ?? 10}
					onEditWorkOrder={openEditDialog}
				/>
			)}
			{workOrderDialog && (
				<WorkOrderDialog
					key={
						workOrderDialog.mode === 'edit'
							? `edit-${workOrderDialog.workOrder.id}`
							: 'create'
					}
					dialog={workOrderDialog}
					onClose={closeWorkOrderDialog}
				/>
			)}
		</>
	);
}
