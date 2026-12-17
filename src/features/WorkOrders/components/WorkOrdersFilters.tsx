import FilterBar from '../../../ui/FilterElements/FilterBar';
import FilterSelect from '../../../ui/FilterElements/FilterSelect';
import { useListFilters } from '../../../hooks/useListFilters';
import {
	workOrdersPriorityOptions,
	workOrdersStatusOptions,
} from './workOrderFilterOptions';
import FilterSearch from '../../../ui/FilterElements/FilterSearch';

export default function WorkOrdersFilters() {
	const { getFilter, setFilter } = useListFilters();
	return (
		<FilterBar>
			<FilterSearch
				value={getFilter('search') ?? ''}
				onChange={(value) => setFilter('search', value)}
				placeholder='Search work order...'
			/>
			<FilterSelect
				label='Status'
				value={getFilter('status') ?? 'all'}
				onChange={(value) => setFilter('status', value)}
				options={workOrdersStatusOptions}
			/>
			<FilterSelect
				label='Priority'
				value={getFilter('priority') ?? 'all'}
				onChange={(value) => setFilter('priority', value)}
				options={workOrdersPriorityOptions}
			/>
		</FilterBar>
	);
}
