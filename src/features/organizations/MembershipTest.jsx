import { useAuth } from '../../context/AuthProvider';
import { useOrganization } from '../../context/OrganizationProvider';

export default function MembershipTest() {
	const { user, signOut } = useAuth();

	const { memberships, activeOrganization, role } = useOrganization();

	return (
		<div>
			<h1>RelayOps Membership Test</h1>

			<p>Signed in as: {user.email}</p>

			<h2>Your organizations</h2>

			<ul>
				{memberships.map((membership) => (
					<li key={membership.id}>
						{membership.organizations?.name}
						{' — '}
						{membership.role}
					</li>
				))}
			</ul>

			<h2>Currently selected organization</h2>

			<p>{activeOrganization?.name}</p>
			<p>Role: {role}</p>

			<button onClick={() => signOut()}>Sign out</button>
		</div>
	);
}
