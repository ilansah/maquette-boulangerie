import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ cookies }) => {
	// Supprimer le cookie d'authentification
	cookies.delete('auth_token', { path: '/' });

	return json({ success: true });
};
