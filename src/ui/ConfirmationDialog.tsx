import {
	AlertDialog,
	AlertDialogContent,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogDescription,
	AlertDialogFooter,
} from '../components/ui/alert-dialog';
import Button from './Button';

export default function ConfirmationDialog({
	open,
	onOpenChange,
	title,
	description,
	confirmLabel = 'Confirm',
	cancelLabel = 'Go back',
	destructive = false,
	isPending = false,
	error,
	onConfirm,
}) {
	return (
		<AlertDialog
			open={open}
			onOpenChange={(nextOpen) => {
				if (!isPending) onOpenChange(nextOpen);
			}}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{title}</AlertDialogTitle>
					<AlertDialogDescription>{description}</AlertDialogDescription>
				</AlertDialogHeader>
				{error && (
					<p role='alert' className='text-red-600'>
						{error}
					</p>
				)}
				<AlertDialogFooter>
					<Button
						type='button'
						disabled={isPending}
						onClick={() => onOpenChange(false)}>
						{cancelLabel}
					</Button>
					<Button
						type='button'
						disabled={isPending}
						onClick={onConfirm}
						className={
							destructive
								? 'bg-red-600 text-white hover:bg-red-700'
								: 'bg-blue-600 text-white hover:bg-blue-700'
						}>
						{isPending ? 'Processing...' : confirmLabel}
					</Button>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
