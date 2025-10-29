import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { verifyToken } from '$lib/server/auth';

export const GET: RequestHandler = async ({ cookies }) => {
	const token = cookies.get('auth_token');

	if (!token) {
		return json({ authenticated: false }, { status: 401 });
	}

	const decoded = verifyToken(token);

	if (!decoded) {
		// Token invalide, supprimer le cookie
		cookies.delete('auth_token', { path: '/' });
		return json({ authenticated: false }, { status: 401 });
	}

	return json({ authenticated: true, username: decoded.username });
};
