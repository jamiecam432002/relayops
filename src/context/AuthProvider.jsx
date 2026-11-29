import { useQueryClient } from '@tanstack/react-query';
import { createContext, useContext, useEffect, useState } from 'react';
import supabase from '@/lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [session, setSession] = useState(null);
	const [initializing, setInitializing] = useState(true);

	const queryClient = useQueryClient();

	useEffect(() => {
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((event, newSession) => {
			setSession(newSession);

			if (event === 'INITIAL_SESSION') {
				setInitializing(false);
			}
		});

		return () => subscription.unsubscribe();
	}, []);

	useEffect(() => {
		if (!initializing && !session) {
			queryClient.clear();
		}
	}, [initializing, session, queryClient]);

	async function signIn(email, password) {
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (error) throw error;
	}

	async function signOut() {
		const { error } = await supabase.auth.signOut();

		if (error) throw error;
	}

	const value = {
		session,
		user: session?.user ?? null,
		initializing,
		signIn,
		signOut,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
	const context = useContext(AuthContext);

	if (!context) {
		throw new Error('useAuth must be used inside AuthProvider!');
	}
	return context;
}
