import Userbar from './Userbar';
import { useOrganization } from '../../context/OrganizationProvider';

export default function ClientBar() {
	const { activeOrganization } = useOrganization();
	return (
		<div className='flex justify-between pt-6 pb-5 border-b text-secondary items-center'>
			<p className='text-[1.3rem]'>{activeOrganization?.name}</p>
			<Userbar />
		</div>
	);
}
