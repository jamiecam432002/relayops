import DataTable from '../../../ui/TableElements/DataTable';
import { Card, CardContent } from '../../../components/ui/card';
import CustomersTableRow from './CustomersTableRow';
import { useListFilters } from '../../../hooks/useListFilters';

export default function CustomersTable({
	customers,
	pageSize,
	isPending,
	total,
	onEditCustomer,
}) {
	const { getPage, setPage } = useListFilters();
	const pagination = {
		page: getPage(),
		pageSize,
		total,
		onPageChange: setPage,
		disabled: isPending,
	};

	return (
		<div>
			<Card>
				<CardContent>
					<DataTable pagination={pagination}>
						<DataTable.Header>
							<DataTable.HeaderCell className='px-6 py-4'>
								Customer
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Primary contact
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Email
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Service locations
							</DataTable.HeaderCell>
							<DataTable.HeaderCell className='px-6 py-4'>
								Actions
							</DataTable.HeaderCell>
						</DataTable.Header>
						<DataTable.Body
							data={customers}
							colSpan={4}
							render={(customer) => (
								<CustomersTableRow
									customer={customer}
									key={customer.id}
									onEdit={() => onEditCustomer(customer)}
								/>
							)}></DataTable.Body>
					</DataTable>
				</CardContent>
			</Card>
		</div>
	);
}
