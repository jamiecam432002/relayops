import {
	TabsContent,
	TabsList,
	TabsTrigger,
} from '../../../components/ui/tabs';
import EntityTabs from '../../../ui/EntityTabs';

export default function CustomerTabs({ className = '' }) {
	return (
		<EntityTabs className={className} defaultValue='location'>
			<TabsList variant='line'>
				<TabsTrigger value='locations'>Locations</TabsTrigger>
				<TabsTrigger value='contacts'>Contacts</TabsTrigger>
				<TabsTrigger value='orderhistory'>Order History</TabsTrigger>
			</TabsList>
			<TabsContent value='locations'>
				<p>Customer locations</p>
			</TabsContent>
			<TabsContent value='contacts'>
				<p>Customer contacts</p>
			</TabsContent>
			<TabsContent value='orderhistory'>
				<p>Customer order history</p>
			</TabsContent>
		</EntityTabs>
	);
}
