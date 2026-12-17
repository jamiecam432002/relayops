export const workorderStatusConfig = {
	pending: {
		label: 'Pending',
		tone: 'warning',
	},
	scheduled: {
		label: 'Scheduled',
		tone: 'info',
	},
	in_progress: {
		label: 'In Progress',
		tone: 'info',
	},
	completed: {
		label: 'Completed',
		tone: 'success',
	},
	cancelled: {
		label: 'Cancelled',
		tone: 'danger',
	},
	new: {
		label: 'New',
		tone: 'info',
	},
	on_hold: {
		label: 'On Hold',
		tone: 'warning',
	},
};

export const workorderPriorityConfig = {
	low: { label: 'Low', tone: 'neutral' },
	normal: { label: 'Normal', tone: 'info' },
	high: { label: 'High', tone: 'warning' },
	urgent: { label: 'Urgent', tone: 'danger' },
};
