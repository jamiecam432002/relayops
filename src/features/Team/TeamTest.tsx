import { useOrganization } from '../../context/OrganizationProvider';

import { useVisibleTeamMembers } from './useVisibleTeamMembers';

export default function TeamTest() {
	const { activeOrganization, role } = useOrganization();

	const {
		data: members = [],
		isPending,
		isError,
		error,
	} = useVisibleTeamMembers();

	if (isPending) {
		return <p>Loading team members...</p>;
	}

	if (isError) {
		return <p>Error: {error.message}</p>;
	}

	return (
		<div>
			<h1>{activeOrganization.name}</h1>

			<p>Your role: {role}</p>

			<h2>Visible membership records</h2>

			<ul>
				{members.map((member) => (
					<li key={member.id}>
						{member.user_id} — {member.role}
					</li>
				))}
			</ul>
		</div>
	);
}
