import { BrowserRouter, Route, Routes } from 'react-router';

import Overview from './pages/Overview';
import WorkOrders from './pages/WorkOrders';
import Dispatch from './pages/Dispatch';
import Customers from './pages/Customers';
import CustomerDetails from './pages/CustomerDetails';
import Team from './pages/Team';
import Reports from './pages/Reports';
import AppLayout from './ui/AppLayout';
import Settings from './pages/Settings';
import LoginPage from './features/auth/LoginPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthProvider';
import { OrganizationProvider } from './context/OrganizationProvider';
import RequireOrganization from './features/auth/RequireOrganization';
import RequireRole from './ui/RequireRole';
import RoleHomeRedirect from './ui/RoleHomeRedirect';
import { ACCESS } from './config/permissions';
import AccessDenied from './pages/AccessDenied';
import MyJobs from './pages/MyJobs';
import WorkOrderDetails from './pages/WorkOrderDetails';

function App() {
	const queryClient = new QueryClient();
	return (
		<QueryClientProvider client={queryClient}>
			<AuthProvider>
				<OrganizationProvider>
					<BrowserRouter>
						<Routes>
							<Route path='login' element={<LoginPage />} />
							<Route element={<RequireOrganization />}>
								<Route element={<AppLayout />}>
									<Route index element={<RoleHomeRedirect />} />
									<Route path='access-denied' element={<AccessDenied />} />

									<Route
										element={<RequireRole allowedRoles={ACCESS.overview} />}>
										<Route path='overview' element={<Overview />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.workOrders} />}>
										<Route path='work-orders' element={<WorkOrders />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.workOrders} />}>
										<Route
											path='work-orders/:workOrderId'
											element={<WorkOrderDetails />}
										/>
									</Route>

									<Route
										element={<RequireRole allowedRoles={ACCESS.dispatch} />}>
										<Route path='dispatch' element={<Dispatch />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.customers} />}>
										<Route path='customers' element={<Customers />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.customers} />}>
										<Route
											path='customers/:customerId'
											element={<CustomerDetails />}
										/>
									</Route>

									<Route element={<RequireRole allowedRoles={ACCESS.team} />}>
										<Route path='team' element={<Team />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.reports} />}>
										<Route path='reports' element={<Reports />} />
									</Route>
									<Route
										element={<RequireRole allowedRoles={ACCESS.settings} />}>
										<Route path='settings' element={<Settings />} />
									</Route>
									<Route element={<RequireRole allowedRoles={ACCESS.myJobs} />}>
										<Route path='my-jobs' element={<MyJobs />} />
									</Route>
								</Route>
							</Route>
						</Routes>
					</BrowserRouter>
				</OrganizationProvider>
			</AuthProvider>
		</QueryClientProvider>
	);
}

export default App;
