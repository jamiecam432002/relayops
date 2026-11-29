import { Link } from 'react-router';

export default function AccessDenied() {
	return (
		<div>
			<h1>Access denied</h1>
			<p>Your current role doesn't allow access to this page.</p>
			<Link to='/'>Return to your home page</Link>
		</div>
	);
}
