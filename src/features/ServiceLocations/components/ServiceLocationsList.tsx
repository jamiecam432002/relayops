import Button from '../../../ui/Button';

export default function ServiceLocationsList({ locations, onEditLocation }) {
	if (locations.length === 0) {
		return <p>No service locations have been added yet.</p>;
	}
	return (
		<div className='space-y-4'>
			{locations.map((location) => (
				<div key={location.id} className='rounded-lg border p-4'>
					<h3>{location.name}</h3>
					<p>
						{location.address_line1}, {location.city}, {location.region}
					</p>
					<p>Status: {location.status}</p>
					<Button onClick={() => onEditLocation(location)}>
						Edit location
					</Button>
				</div>
			))}
		</div>
	);
}
