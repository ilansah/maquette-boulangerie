import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getProductById, updateProduct, deleteProduct } from '$lib/server/db';
import { verifyToken } from '$lib/server/auth';

// GET - Récupérer un produit par ID (public)
export const GET: RequestHandler = async ({ params }) => {
	const product = getProductById(params.id);

	if (!product) {
		return json({ error: 'Product not found' }, { status: 404 });
	}

	return json(product);
};

// PUT - Modifier un produit (authentifié uniquement)
export const PUT: RequestHandler = async ({ request, cookies, params }) => {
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

		const updatedProduct = updateProduct(params.id, productData);

		if (!updatedProduct) {
			return json({ error: 'Product not found' }, { status: 404 });
		}

		return json(updatedProduct);
	} catch (error) {
		console.error('Update product error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};

// DELETE - Supprimer un produit (authentifié uniquement)
export const DELETE: RequestHandler = async ({ cookies, params }) => {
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

		const success = deleteProduct(params.id);

		if (!success) {
			return json({ error: 'Product not found' }, { status: 404 });
		}

		return json({ success: true });
	} catch (error) {
		console.error('Delete product error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};
