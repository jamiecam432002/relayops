export { cn } from "cn"

export function toTimestamp(value) {
	if (!value) return null;

	const date = new Date(value);

	if (Number.isNaN(date.getTime())) {
		throw new Error('invalid scheduled date!');
	}

	return date.toISOString();
}

export function toDateTimeLocal(value) {
  if (!value) return "";

  const date = new Date(value);

  const local = new Date(
    date.getTime() - date.getTimezoneOffset() * 60_000
  );

  return local.toISOString().slice(0, 16);
}