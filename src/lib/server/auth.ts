import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD_HASH } from '$env/static/private';

export interface AuthToken {
	username: string;
	exp: number;
}

// Générer un hash de mot de passe (pour setup initial)
export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, 10);
}

// Vérifier un mot de passe
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

// Générer un token JWT
export function generateToken(username: string): string {
	return jwt.sign(
		{ username },
		JWT_SECRET,
		{ expiresIn: '7d' } // Token valide 7 jours
	);
}

// Vérifier un token JWT
export function verifyToken(token: string): AuthToken | null {
	try {
		const decoded = jwt.verify(token, JWT_SECRET) as AuthToken;
		return decoded;
	} catch (error) {
		return null;
	}
}

// Authentifier un utilisateur
export async function authenticateUser(username: string, password: string): Promise<boolean> {
	if (username !== ADMIN_USERNAME) {
		return false;
	}

	return verifyPassword(password, ADMIN_PASSWORD_HASH);
}

// Changer le mot de passe (pour la production, stocker dans une DB)
export async function changePassword(currentPassword: string, newPassword: string): Promise<boolean> {
	const isValid = await verifyPassword(currentPassword, ADMIN_PASSWORD_HASH);

	if (!isValid) {
		return false;
	}

	// Pour la production, il faudrait stocker le nouveau hash dans une DB
	// Pour l'instant, on retourne true mais il faudra mettre à jour .env manuellement
	const newHash = await hashPassword(newPassword);
	console.log('New password hash (update .env manually):', newHash);

	return true;
}
