import { Card, CardContent } from '../components/ui/card';
import { Tabs } from '../components/ui/tabs';

export default function EntityTabs({ className = '', defaultValue, children }) {
	return (
		<Card className={className}>
			<CardContent>
				<Tabs defaultValue={defaultValue}>{children}</Tabs>
			</CardContent>
		</Card>
	);
}
