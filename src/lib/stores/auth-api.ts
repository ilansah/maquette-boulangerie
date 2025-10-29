import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createAuthStore() {
	const { subscribe, set } = writable<boolean>(false);

	// Vérifier l'authentification au chargement
	async function checkAuth() {
		if (!browser) return;

		try {
			const response = await fetch('/api/auth/verify');
			const data = await response.json();
			set(data.authenticated);
		} catch (error) {
			console.error('Auth check error:', error);
			set(false);
		}
	}

	// Initialiser
	if (browser) {
		checkAuth();
	}

	return {
		subscribe,
		login: async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
			try {
				const response = await fetch('/api/auth/login', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ username, password })
				});

				const data = await response.json();

				if (response.ok) {
					set(true);
					return { success: true };
				} else {
					return { success: false, error: data.error || 'Login failed' };
				}
			} catch (error) {
				console.error('Login error:', error);
				return { success: false, error: 'Network error' };
			}
		},
		logout: async () => {
			try {
				await fetch('/api/auth/logout', { method: 'POST' });
				set(false);
			} catch (error) {
				console.error('Logout error:', error);
			}
		},
		changePassword: async (currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> => {
			try {
				const response = await fetch('/api/auth/change-password', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ currentPassword, newPassword })
				});

				const data = await response.json();

				if (response.ok) {
					return { success: true };
				} else {
					return { success: false, error: data.error || 'Password change failed' };
				}
			} catch (error) {
				console.error('Change password error:', error);
				return { success: false, error: 'Network error' };
			}
		},
		checkAuth
	};
}

export const isAuthenticated = createAuthStore();
