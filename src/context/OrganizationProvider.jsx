import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthProvider';
import { useMemberships } from '@/features/organizations/useMemberships';

const OrganizationContext = createContext(null);

const STORAGE_PREFIX = 'relayops:active-org:';

function getStoredOrganization(userId) {
	if (!userId) return null;

	try {
		return sessionStorage.getItem(`${STORAGE_PREFIX}${userId}`);
	} catch {
		return null;
	}
}

export function OrganizationProvider({ children }) {
	const { user } = useAuth();
	const [selection, setSelection] = useState(null);

	const { data: memberships = [], isPending, error } = useMemberships(user?.id);

	const selectedId =
		selection?.userId === user?.id
			? selection?.organizationId
			: getStoredOrganization(user?.id);

	// Only a currently active membership may be selected.
	const activeMembership =
		memberships.find(
			(membership) => membership.organization_id === selectedId,
		) ??
		memberships[0] ??
		null;
	const activeOrganization = activeMembership?.organizations ?? null;
	const role = activeMembership?.role ?? null;

	function switchOrganization(organizationId) {
		const allowed = memberships.some(
			(membership) => membership.organization_id === organizationId,
		);

		if (!allowed) {
			throw new Error('You are not a member of this organization!');
		}

		try {
			sessionStorage.setItem(`${STORAGE_PREFIX}${user.id}`, organizationId);
		} catch {}

		setSelection({
			userId: user.id,
			organizationId,
		});
	}

	return (
		<OrganizationContext.Provider
			value={{
				memberships,
				activeMembership,
				activeOrganization,
				role,
				switchOrganization,
				isLoading: Boolean(user) && isPending,
				error,
			}}>
			{children}
		</OrganizationContext.Provider>
	);
}

export function useOrganization() {
	const context = useContext(OrganizationContext);

	if (!context) {
		throw new Error(
			'useOrganization must be used inside of OrganizationProvider!',
		);
	}
	return context;
}
