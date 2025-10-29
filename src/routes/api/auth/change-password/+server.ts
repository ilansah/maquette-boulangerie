import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { verifyToken, changePassword } from '$lib/server/auth';

export const POST: RequestHandler = async ({ request, cookies }) => {
	try {
		// Vérifier l'authentification
		const token = cookies.get('auth_token');

		if (!token) {
			return json({ error: 'Not authenticated' }, { status: 401 });
		}

		const decoded = verifyToken(token);

		if (!decoded) {
			return json({ error: 'Invalid token' }, { status: 401 });
		}

		const { currentPassword, newPassword } = await request.json();

		if (!currentPassword || !newPassword) {
			return json({ error: 'Current and new password required' }, { status: 400 });
		}

		if (newPassword.length < 6) {
			return json({ error: 'Password must be at least 6 characters' }, { status: 400 });
		}

		const success = await changePassword(currentPassword, newPassword);

		if (!success) {
			return json({ error: 'Current password incorrect' }, { status: 401 });
		}

		return json({ success: true, message: 'Password changed successfully. Update .env file with new hash.' });
	} catch (error) {
		console.error('Change password error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
