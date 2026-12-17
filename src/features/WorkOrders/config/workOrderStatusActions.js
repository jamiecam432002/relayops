export const WORK_ORDER_STATUS_ACTIONS = {
	scheduled: {
		label: 'Schedule work order',
	},
	in_progress: {
		label: 'Start work',
	},
	on_hold: {
		label: 'Put on hold',
	},
	completed: {
		label: 'Complete work order',
		confirmation: {
			title: 'Complete work order?',
			description:
				'This work order will be marked as completed. Its status can no longer be changed.',
			confirmLabel: 'Complete work order',
		},
	},
	cancelled: {
		label: 'Cancel work order',
		destructive: true,
		confirmation: {
			title: 'Cancel work order?',
			description:
				'This work order will be permanently cancelled. Its status can no longer be changed.',
			confirmLabel: 'Cancel work order',
		},
	},
};
