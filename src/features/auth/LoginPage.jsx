import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../context/AuthProvider';
import { useLocation, useNavigate } from 'react-router';

export default function LoginPage() {
	const { signIn } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();

	const [serverError, setServerError] = useState('');

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm();

	async function onSubmit({ email, password }) {
		setServerError('');

		try {
			await signIn(email, password);

			const destination = location.state?.from?.pathname ?? '/membership-test';

			navigate(destination, { replace: true });
		} catch (error) {
			setServerError(error.message);
		}
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<h1>Sign in to RelayOps</h1>

			<div>
				<label htmlFor='email'>Email</label>
				<input
					id='email'
					type='email'
					autoComplete='email'
					{...register('email', {
						required: 'Email is required',
					})}
				/>
				{errors.email && <p>{errors.email.message}</p>}
			</div>

			<div>
				<label htmlFor='password'>Password</label>
				<input
					id='password'
					type='password'
					autoComplete='current-password'
					{...register('password', {
						required: 'Password is required',
					})}
				/>
				{errors.password && <p>{errors.password.message}</p>}
			</div>

			{serverError && <p role='alert'>{serverError}</p>}

			<button type='submit' disabled={isSubmitting}>
				{isSubmitting ? 'Signing in...' : 'Sign in'}
			</button>
		</form>
	);
}
