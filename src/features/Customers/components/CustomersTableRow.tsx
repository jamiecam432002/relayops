import { NavLink } from 'react-router';
import ButtonGroup from '../../../ui/ButtonGroup';
import DataTable from '../../../ui/TableElements/DataTable';

export default function CustomersTableRow({ customer, onEdit }) {
	return (
		<DataTable.Row>
			<td role='cell' className='px-6 py-4 text-action font-semibold'>
				{customer.name}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{customer.contact_name || '-'}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{customer.contact_email || '-'}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				{customer.number_locations || '-'}
			</td>
			<td role='cell' className='px-6 py-4 text-secondary'>
				<ButtonGroup className='mt-0'>
					<button onClick={onEdit}>Edit customer</button>
					<NavLink to={`/customers/${customer.id}`}>View details</NavLink>
				</ButtonGroup>
			</td>
		</DataTable.Row>
	);
}
