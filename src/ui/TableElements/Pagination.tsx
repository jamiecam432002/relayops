import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';

export default function Pagination({
	total,
	page,
	pageSize,
	onPageChange,
	disabled = false,
}) {
	const totalPages = Math.max(1, Math.ceil(total / pageSize));
	const from = (page - 1) * pageSize + 1;
	const to = page * pageSize > total ? total : page * pageSize;

	return (
		<div className='bg-gray-50 flex w-full items-center justify-between mt-5 py-3'>
			<p className='ml-3 text-[1.2rem] [&_span]:font-semibold'>
				Showing <span>{from}</span> to <span>{to}</span> of <span>{total}</span>{' '}
				results
			</p>
			{totalPages >= 2 && (
				<div className='flex gap-2'>
					<button
						disabled={disabled || page <= 1}
						onClick={() => onPageChange(page - 1)}
						className='flex items-center justify-center gap-2 rounded-sm border-0 px-[1.2rem] py-[0.6rem] text-[1.2rem] font-medium'>
						<HiChevronLeft /> <span>Previous</span>
					</button>
					<button
						disabled={disabled || page >= totalPages}
						onClick={() => onPageChange(page + 1)}
						className='flex items-center justify-center gap-2 rounded-sm border-0 px-[1.2rem] py-[0.6rem] text-[1.2rem] font-medium'>
						<span>Next</span> <HiChevronRight />
					</button>
				</div>
			)}
		</div>
	);
}
