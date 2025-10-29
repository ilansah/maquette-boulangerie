import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getAllProducts, createProduct } from '$lib/server/db';
import { verifyToken } from '$lib/server/auth';

// GET - Récupérer tous les produits (public)
export const GET: RequestHandler = async () => {
	const products = getAllProducts();
	return json(products);
};

// POST - Créer un produit (authentifié uniquement)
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

		const productData = await request.json();

		if (!productData.name || !productData.category || !productData.price || !productData.image) {
			return json({ error: 'Missing required fields' }, { status: 400 });
		}

		const newProduct = createProduct(productData);

		return json(newProduct, { status: 201 });
	} catch (error) {
		console.error('Create product error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
