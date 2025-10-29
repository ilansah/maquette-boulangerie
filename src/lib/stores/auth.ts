import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const ADMIN_USERNAME = 'admin';
const DEFAULT_PASSWORD = 'creapain2025';

function getStoredPassword(): string {
	if (browser) {
		return localStorage.getItem('adminPassword') || DEFAULT_PASSWORD;
	}
	return DEFAULT_PASSWORD;
}

function createAuthStore() {
	const { subscribe, set, update } = writable<boolean>(false);

	// Vérifier si l'utilisateur est déjà connecté au chargement
	if (browser) {
		const isAuth = localStorage.getItem('isAdminAuthenticated') === 'true';
		set(isAuth);
	}

	return {
		subscribe,
		login: (username: string, password: string): boolean => {
			const storedPassword = getStoredPassword();
			if (username === ADMIN_USERNAME && password === storedPassword) {
				set(true);
				if (browser) {
					localStorage.setItem('isAdminAuthenticated', 'true');
				}
				return true;
			}
			return false;
		},
		logout: () => {
			set(false);
			if (browser) {
				localStorage.removeItem('isAdminAuthenticated');
			}
		},
		changePassword: (currentPassword: string, newPassword: string): boolean => {
			const storedPassword = getStoredPassword();
			if (currentPassword === storedPassword) {
				if (browser) {
					localStorage.setItem('adminPassword', newPassword);
				}
				return true;
			}
			return false;
		}
	};
}

export const isAuthenticated = createAuthStore();
