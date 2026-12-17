import supabase from '@/lib/supabase';

const PAGE_SIZE = 10;

export async function getWorkOrders({
	organizationId,
	search = '',
	status = 'all',
	priority = 'all',
	page = 1,
}) {
	if (!organizationId) throw new Error('Organization ID is required!');

	let query = supabase
		.from('work_orders')
		.select(
			`
            id,
            organization_id,
            customer_id,
            location_id,
            title,
            description,
            status,
            priority,
            scheduled_start,
            scheduled_end,
            created_at,

            customer:customers!work_orders_customer_fk (
                id,
                name
            ),
            location:service_locations!work_orders_location_fk (
                id,
                name,
                city,
                region
            )
        `,
			{ count: 'exact' },
		)
		.eq('organization_id', organizationId);

	if (search.trim()) {
		query = query.ilike('title', `%${search.trim()}%`);
	}

	if (status !== 'all') {
		query = query.eq('status', status);
	}

	if (priority !== 'all') {
		query = query.eq('priority', priority);
	}

	const from = (page - 1) * PAGE_SIZE;
	const to = from + PAGE_SIZE - 1;

	const { data, count, error } = await query
		.order('created_at', { ascending: false })
		.order('id', { ascending: false })
		.range(from, to);

	if (error) throw error;

	return {
		workOrders: data ?? [],
		total: count ?? 0,
		page,
		pageSize: PAGE_SIZE,
	};
}
