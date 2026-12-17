import { Card, CardContent } from '../components/ui/card';

export default function SummaryCard({ title, children, className = '' }) {
	return (
		<div className={className}>
			<Card>
				<CardContent>
					{title && <h3 className='mb-5 text-[1.4rem]'>{title}</h3>}

					<dl className='divide-y divide-[#E2E8F0]'>{children}</dl>
				</CardContent>
			</Card>
		</div>
	);
}

export function SummaryItem({ label, children }) {
	return (
		<div key={label} className='flex flex-col pt-2 pb-2'>
			<dt className='text-[1.2rem] text-mid-gray font-semibold mb-1'>
				{label}
			</dt>
			<dd className='text-[1.3rem] text-secondary'>{children ?? '-'}</dd>
		</div>
	);
}

SummaryCard.Item = SummaryItem;
