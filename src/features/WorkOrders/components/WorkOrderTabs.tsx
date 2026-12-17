import {
	TabsContent,
	TabsList,
	TabsTrigger,
} from '../../../components/ui/tabs';
import EntityTabs from '../../../ui/EntityTabs';

export default function WorkOrderTabs({ className = '' }) {
	return (
		<EntityTabs className={className} defaultValue='overview'>
			<TabsList variant='line'>
				<TabsTrigger value='overview'>Overview</TabsTrigger>
				<TabsTrigger value='tasks'>Tasks</TabsTrigger>
				<TabsTrigger value='activity'>Activity</TabsTrigger>
				<TabsTrigger value='files'>Files</TabsTrigger>
			</TabsList>
			<TabsContent value='overview'>
				<p>Work order overview</p>
			</TabsContent>
			<TabsContent value='tasks'>
				<p>Work order tasks</p>
			</TabsContent>
			<TabsContent value='activity'>
				<p>Work order activity</p>
			</TabsContent>
			<TabsContent value='files'>
				<p>Work order files</p>
			</TabsContent>
		</EntityTabs>
	);
}
