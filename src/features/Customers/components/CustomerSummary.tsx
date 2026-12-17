import SummaryCard from '../../../ui/SummaryCard';

export default function CustomerSummary({ customer }) {
	return (
		<SummaryCard title='Account Summary' className='flex-[0_0_40%]'>
			<SummaryCard.Item label='Primary contact'>
				{customer.contact_name}
			</SummaryCard.Item>
			<SummaryCard.Item label='Email'>
				{customer.contact_email}
			</SummaryCard.Item>
			<SummaryCard.Item label='Phone'>
				{customer.contact_phone}
			</SummaryCard.Item>
			<SummaryCard.Item label='Locations'>3</SummaryCard.Item>
		</SummaryCard>
	);
}
