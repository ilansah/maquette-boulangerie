import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { authenticateUser, generateToken } from '$lib/server/auth';

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		const { username, password } = await request.json();

		if (!username || !password) {
			return json({ error: 'Username and password required' }, { status: 400 });
		}

		const isValid = await authenticateUser(username, password);

		if (!isValid) {
			return json({ error: 'Invalid credentials' }, { status: 401 });
		}

		// Générer un token JWT
		const token = generateToken(username);

		// Stocker le token dans un cookie httpOnly sécurisé
		cookies.set('auth_token', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'strict',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 60 * 60 * 24 * 7 // 7 jours
		});

		return json({ success: true });
	} catch (error) {
		console.error('Login error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
