import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export interface Product {
	id: string;
	name: string;
	category: 'pains' | 'viennoiseries' | 'patisseries' | 'sandwichs';
	price: number;
	image: string;
}

const defaultProducts: Product[] = [
	{ id: '1', name: 'Baguette Tradition', category: 'pains', price: 1.20, image: 'https://plus.unsplash.com/premium_photo-1726863138774-d746a9d50f6f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470' },
	{ id: '2', name: 'Pain de Mie', category: 'pains', price: 1.50, image: 'https://plus.unsplash.com/premium_photo-1725469970279-dec43c20ee61?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1471' },
	{ id: '3', name: 'Pain Complet aux Céréales', category: 'pains', price: 1.60, image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470' },
	{ id: '4', name: 'Pain Spécial du Jour', category: 'pains', price: 3.50, image: 'https://images.unsplash.com/photo-1691862469586-9c7c183b27b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' },
	{ id: '5', name: 'Croissants Pur Beurre', category: 'viennoiseries', price: 1.30, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop' },
	{ id: '6', name: 'Pain au Chocolat', category: 'viennoiseries', price: 1.40, image: 'https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470' },
	{ id: '7', name: 'Chausson aux Pommes', category: 'viennoiseries', price: 1.50, image: 'https://images.unsplash.com/photo-1607260551049-a70ff6910e24?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687' },
	{ id: '8', name: 'Cookies Maison', category: 'viennoiseries', price: 1.80, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop' },
	{ id: '9', name: 'Éclairs Assortis', category: 'patisseries', price: 3.50, image: 'https://images.unsplash.com/photo-1612203985729-70726954388c?w=600&h=600&fit=crop' },
	{ id: '10', name: 'Tarte aux Fraises', category: 'patisseries', price: 4.50, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop' },
	{ id: '11', name: 'Tarte au Citron Meringuée', category: 'patisseries', price: 4.00, image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=600&h=600&fit=crop' },
	{ id: '12', name: 'Paris-Brest', category: 'patisseries', price: 3.80, image: 'https://images.unsplash.com/photo-1578775887804-699de7086ff9?w=600&h=600&fit=crop' },
	{ id: '13', name: 'Tartelettes Variées', category: 'patisseries', price: 3.90, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop' },
	{ id: '14', name: 'Gâteaux Individuels', category: 'patisseries', price: 4.20, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop' },
	{ id: '15', name: 'Brochettes Sucrées', category: 'patisseries', price: 4.50, image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&h=600&fit=crop' },
	{ id: '16', name: 'Gâteau d\'Anniversaire Personnalisé', category: 'patisseries', price: 5.00, image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop' },
	{ id: '17', name: 'Sandwich Baguette Poulet Crudités', category: 'sandwichs', price: 4.50, image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&h=600&fit=crop' },
	{ id: '18', name: 'Wraps Variés', category: 'sandwichs', price: 5.50, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=600&fit=crop' },
	{ id: '19', name: 'Panini Fromage', category: 'sandwichs', price: 5.00, image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&h=600&fit=crop' },
	{ id: '20', name: 'Quiche Lorraine', category: 'sandwichs', price: 4.80, image: 'https://images.unsplash.com/photo-1619096252214-ef06c45683e3?w=600&h=600&fit=crop' },
	{ id: '21', name: 'Tarte Salée du Jour', category: 'sandwichs', price: 5.20, image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=600&h=600&fit=crop' },
	{ id: '22', name: 'Petits Fours Salés', category: 'sandwichs', price: 5.00, image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=600&h=600&fit=crop' }
];

function createProductStore() {
	// Initialiser avec les produits du localStorage ou les produits par défaut
	const initialProducts = browser
		? JSON.parse(localStorage.getItem('products') || JSON.stringify(defaultProducts))
		: defaultProducts;

	const { subscribe, set, update } = writable<Product[]>(initialProducts);

	return {
		subscribe,
		add: (product: Omit<Product, 'id'>) => {
			const newProduct: Product = {
				...product,
				id: Date.now().toString()
			};
			update(products => {
				const updated = [...products, newProduct];
				if (browser) {
					localStorage.setItem('products', JSON.stringify(updated));
				}
				return updated;
			});
		},
		update: (id: string, updatedProduct: Omit<Product, 'id'>) => {
			update(products => {
				const updated = products.map(p =>
					p.id === id ? { ...updatedProduct, id } : p
				);
				if (browser) {
					localStorage.setItem('products', JSON.stringify(updated));
				}
				return updated;
			});
		},
		delete: (id: string) => {
			update(products => {
				const updated = products.filter(p => p.id !== id);
				if (browser) {
					localStorage.setItem('products', JSON.stringify(updated));
				}
				return updated;
			});
		},
		reset: () => {
			set(defaultProducts);
			if (browser) {
				localStorage.setItem('products', JSON.stringify(defaultProducts));
			}
		}
	};
}

export const products = createProductStore();
