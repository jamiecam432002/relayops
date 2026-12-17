export default function ButtonGroup({ children, className }) {
	return (
		<div className={`flex gap-4 justify-end ${className || ''}`}>
			{children}
		</div>
	);
}
