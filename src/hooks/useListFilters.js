import { useSearchParams } from 'react-router';

export function useListFilters() {
	const [searchParams, setSearchParams] = useSearchParams();

	function getFilter(key) {
		return searchParams.get(key);
	}

	function setFilter(key, value) {
		setSearchParams((current) => {
			const next = new URLSearchParams(current);

			if (!value || value === 'all') {
				next.delete(key);
			} else {
				next.set(key, value);
			}

			next.delete('page');

			return next;
		});
	}

	function getPage() {
		const rawPage = searchParams.get('page');
		if (rawPage === null) return 1;
		const page = Number(rawPage);

		return Number.isSafeInteger(page) && page > 0 ? page : 1;
	}

	function setPage(page) {
		setSearchParams((current) => {
			const next = new URLSearchParams(current);

			if (page <= 1) {
				next.delete('page');
			} else {
				next.set('page', String(page));
			}

			return next;
		});
	}
	return { getFilter, setFilter, getPage, setPage };
}
