import { useNavigate } from 'react-router';
import { useOrganization } from '../../context/OrganizationProvider';
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from '../../components/ui/select';

export default function OrganizationSwitcher() {
	const navigate = useNavigate();

	const { memberships, activeOrganization, role, switchOrganization } =
		useOrganization();

	function handleChange(organizationId) {
		if (!organizationId || organizationId === activeOrganization?.id) return;
		switchOrganization(organizationId);

		navigate('/');
	}

	if (!activeOrganization) return null;

	return (
		<div className='space-y-2'>
			<p className='text-xs text-gray-500'>Organization</p>

			<Select value={activeOrganization.name} onValueChange={handleChange}>
				<SelectTrigger className='w-full py-6 px-3 bg-[#1E293B] border-[#334155] text-[#F8FAFC] hover:bg-[#334155]'>
					<SelectValue placeholder='Select organization' />
				</SelectTrigger>

				<SelectContent>
					{memberships.map((membership) => (
						<SelectItem key={membership.id} value={membership.organization_id}>
							{membership.organizations.name}
						</SelectItem>
					))}
				</SelectContent>
			</Select>

			<p className='text-xs text-gray-500'>Your role: {role}</p>
		</div>
	);
}
