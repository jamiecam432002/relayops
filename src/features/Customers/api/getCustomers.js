import supabase from '@/lib/supabase';

export const CUSTOMERS_PAGE_SIZE = 10;

function escapeLike(value) {
	return value.replace(/[\\%_]/g, '\\$&');
}

export async function getCustomers({
	organizationId,
	search = '',
	status = 'all',
	page = 1,
	sort = 'name_asc',
}) {
	let query = supabase
		.from('customers')
		.select(
			`
            id,
            organization_id,
            name,
            contact_name,
            contact_email,
            contact_phone,
            status,
            created_at,
			notes
        `,
			{ count: 'exact' },
		)
		.eq('organization_id', organizationId);

	// customer name search
	if (search.trim()) {
		query = query.ilike('name', `%${escapeLike(search.trim())}%`);
	}

	// status
	if (status !== 'all') {
		query = query.eq('status', status);
	}

	// server side sorting
	if (sort === 'name_desc') {
		query = query.order('name', { ascending: false });
	} else if (sort === 'newest') {
		query = query.order('created_at', {
			ascending: false,
		});
	} else {
		query = query.order('name', {
			ascending: true,
		});
	}

	query = query.order('id', {
		ascending: true,
	});

	// server side pagination
	const from = (page - 1) * CUSTOMERS_PAGE_SIZE;
	const to = from + CUSTOMERS_PAGE_SIZE - 1;

	const { data, count, error } = await query.range(from, to);

	if (error) throw error;

	return {
		customers: data ?? [],
		total: count ?? 0,
		page,
		pageSize: CUSTOMERS_PAGE_SIZE,
	};
}
