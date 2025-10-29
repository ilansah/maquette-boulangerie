import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export interface Product {
	id: string;
	name: string;
	category: 'pains' | 'viennoiseries' | 'patisseries' | 'sandwichs';
	price: number;
	image: string;
}

function createProductStore() {
	const { subscribe, set, update } = writable<Product[]>([]);

	// Charger les produits depuis l'API
	async function loadProducts() {
		if (!browser) return;

		try {
			const response = await fetch('/api/products');
			const data = await response.json();
			set(data);
		} catch (error) {
			console.error('Load products error:', error);
		}
	}

	// Initialiser
	if (browser) {
		loadProducts();
	}

	return {
		subscribe,
		load: loadProducts,
		add: async (product: Omit<Product, 'id'>): Promise<{ success: boolean; error?: string }> => {
			try {
				const response = await fetch('/api/products', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(product)
				});

				const data = await response.json();

				if (response.ok) {
					update(products => [...products, data]);
					return { success: true };
				} else {
					return { success: false, error: data.error || 'Failed to add product' };
				}
			} catch (error) {
				console.error('Add product error:', error);
				return { success: false, error: 'Network error' };
			}
		},
		update: async (id: string, product: Omit<Product, 'id'>): Promise<{ success: boolean; error?: string }> => {
			try {
				const response = await fetch(`/api/products/${id}`, {
					method: 'PUT',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(product)
				});

				const data = await response.json();

				if (response.ok) {
					update(products => products.map(p => p.id === id ? data : p));
					return { success: true };
				} else {
					return { success: false, error: data.error || 'Failed to update product' };
				}
			} catch (error) {
				console.error('Update product error:', error);
				return { success: false, error: 'Network error' };
			}
		},
		delete: async (id: string): Promise<{ success: boolean; error?: string }> => {
			try {
				const response = await fetch(`/api/products/${id}`, {
					method: 'DELETE'
				});

				if (response.ok) {
					update(products => products.filter(p => p.id !== id));
					return { success: true };
				} else {
					const data = await response.json();
					return { success: false, error: data.error || 'Failed to delete product' };
				}
			} catch (error) {
				console.error('Delete product error:', error);
				return { success: false, error: 'Network error' };
			}
		}
	};
}

export const products = createProductStore();
