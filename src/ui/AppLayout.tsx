import { Outlet } from 'react-router';
import AppSidebar from './SidebarElements/AppSidebar';
import ClientBar from './HeaderElements/ClientBar';
import { Toaster } from '../components/ui/sonner';

export default function AppLayout() {
	return (
		<>
			<Toaster position='top-right' richColors />
			<div>
				<AppSidebar />
				<main className='w-full pt-0 pr-[3rem] pb-[6.4rem] pl-[62px] lg:pl-[72px] lg:pl-[220px] bg-grey-50'>
					<ClientBar />
					<Outlet />
				</main>
			</div>
		</>
	);
}
