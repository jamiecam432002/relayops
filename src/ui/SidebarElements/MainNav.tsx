import { NavLink } from 'react-router';
import { ACCESS, canAccess } from '../../config/permissions';
import { useOrganization } from '../../context/OrganizationProvider';

import {
	HiHome,
	HiClipboardDocumentList,
	HiCalendar,
	HiMiniUsers,
	HiChartBar,
	HiMiniCog8Tooth,
} from 'react-icons/hi2';

const navItems = [
	{
		path: 'overview',
		icon: <HiHome />,
		label: 'Overview',
		roles: ACCESS.overview,
	},
	{
		path: 'work-orders',
		icon: <HiClipboardDocumentList />,
		label: 'Work Orders',
		roles: ACCESS.workOrders,
	},
	{
		path: 'dispatch',
		icon: <HiCalendar />,
		label: 'Dispatch',
		roles: ACCESS.dispatch,
	},
	{
		path: 'customers',
		icon: <HiMiniUsers />,
		label: 'Customers',
		roles: ACCESS.customers,
	},
	{
		path: 'team',
		icon: <HiMiniUsers />,
		label: 'Team',
		roles: ACCESS.team,
	},
	{
		path: 'reports',
		icon: <HiChartBar />,
		label: 'Reports',
		roles: ACCESS.reports,
	},
	{
		path: 'settings',
		icon: <HiMiniCog8Tooth />,
		label: 'Settings',
		roles: ACCESS.settings,
	},
	{
		path: 'my-jobs',
		icon: <HiMiniUsers />,
		label: 'My Jobs',
		roles: ACCESS.myJobs,
	},
];

export default function MainNav() {
	const { role } = useOrganization();

	const visibleItems = navItems.filter((item) => canAccess(role, item.roles));
	console.log(visibleItems);
	return (
		<nav>
			<ul className='flex flex-col gap-[0.8rem] lg:w-auto'>
				{visibleItems.map((navitem) => (
					<li>
						<NavLink
							to={navitem.path}
							className='group block lg:flex items-center gap-[1.2rem] px-[8px] lg:px-[1.6rem] py-[1rem] text-white [&.active]:bg-action [&.active]:rounded-xl'>
							{navitem.icon}
							<span className='text-[1.4rem] font-medium hidden lg:block'>
								{navitem.label}
							</span>
						</NavLink>
					</li>
				))}
			</ul>
		</nav>
	);
}
