import DataTable from '../../../ui/TableElements/DataTable';
import { Card, CardContent } from '../../../components/ui/card';
import WorkOrdersTableRow from './WorkOrdersTableRow';
import { useListFilters } from '../../../hooks/useListFilters';
import Pagination from '../../../ui/TableElements/Pagination';

export default function WorkOrdersTable({
	workOrders,
	pageSize,
	error,
	total,
	onEditWorkOrder,
}) {
	const { getPage, setPage } = useListFilters();

	const pagination = {
		page: getPage(),
		pageSize,
		total,
		onPageChange: setPage,
	};
	return (
		<div>
			<Card>
				<CardContent>
					<DataTable pagination={pagination}>
						<DataTable.Header>
							<DataTable.HeaderCell className='px-6 py-4'>
								Work Order
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Customer
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Service Location
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Status
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Priority
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Scheduled
							</DataTable.HeaderCell>
						</DataTable.Header>
						<DataTable.Body
							data={workOrders}
							colSpan={6}
							render={(workorder) => (
								<WorkOrdersTableRow
									workorder={workorder}
									key={workorder.id}
									onEdit={() => onEditWorkOrder(workorder)}
								/>
							)}></DataTable.Body>
					</DataTable>
				</CardContent>
			</Card>
		</div>
	);
}
