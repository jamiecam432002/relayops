export const WORK_ORDER_TRANSITIONS = {
	new: ['scheduled', 'cancelled'],
	scheduled: ['in_progress', 'on_hold', 'cancelled'],
	in_progress: ['on_hold', 'completed', 'cancelled'],
	on_hold: ['scheduled', 'in_progress', 'cancelled'],
	completed: [],
	cancelled: [],
};

export function getAllowedTransitions(status) {
	return WORK_ORDER_TRANSITIONS[status] ?? [];
}

export function canTransition(from, to) {
	return getAllowedTransitions(from).includes(to);
}
