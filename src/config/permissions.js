export const ACCESS = {
	overview: ['admin', 'dispatcher'],
	workOrders: ['admin', 'dispatcher'],
	dispatch: ['admin', 'dispatcher'],
	customers: ['admin', 'dispatcher'],
	settings: ['admin'],
	team: ['admin'],
	reports: ['admin'],
	myJobs: ['technician'],
};

const LANDING_ROUTES = {
	admin: '/overview',
	dispatcher: '/overview',
	technician: '/my-jobs',
};

export function canAccess(role, allowedRoles) {
	return allowedRoles.includes(role);
}

export function getLandingRoute(role) {
	return LANDING_ROUTES[role] ?? '/access-denied';
}
