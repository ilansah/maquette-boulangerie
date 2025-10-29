<script lang="ts">
	import { page } from '$app/stores';
	import { products } from '$lib/stores/products-api';
	import type { Product } from '$lib/stores/products-api';

	let selectedCategory = $state('tous');
	let searchQuery = $state('');
	let productList = $state<Product[]>([]);

	// Récupérer les produits depuis le store
	$effect(() => {
		const unsubscribe = products.subscribe(value => {
			productList = value;
		});
		return unsubscribe;
	});

	// Récupérer les paramètres depuis l'URL
	$effect(() => {
		const urlSearchQuery = $page.url.searchParams.get('search');
		const urlCategory = $page.url.searchParams.get('category');

		if (urlSearchQuery) {
			searchQuery = urlSearchQuery;
			selectedCategory = 'tous'; // Réinitialiser le filtre de catégorie lors d'une recherche
		}

		if (urlCategory) {
			selectedCategory = urlCategory;
			searchQuery = ''; // Réinitialiser la recherche lors d'un filtre de catégorie
		}
	});

	const filteredProducts = $derived.by(() => {
		let filtered = productList;

		// Filtrer par catégorie
		if (selectedCategory !== 'tous') {
			filtered = filtered.filter(p => p.category === selectedCategory);
		}

		// Filtrer par recherche
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(p =>
				p.name.toLowerCase().includes(query) ||
				p.category.toLowerCase().includes(query)
			);
		}

		return filtered;
	});
</script>

<svelte:head>
	<title>Nos Produits - Créa'Pain</title>
</svelte:head>

<section class="products-section products-page">
	<div class="products-container">
		{#if searchQuery}
			<div class="search-info">
				<p>Résultats de recherche pour "<strong>{searchQuery}</strong>"</p>
				<button onclick={() => { searchQuery = ''; window.history.pushState({}, '', '/produits'); }} class="clear-search">
					Effacer la recherche
				</button>
			</div>
		{/if}

		<div class="products-header">
			<h2 class="products-title">Nos Produits</h2>
		</div>

		<!-- Category Tabs -->
		<div class="category-tabs">
			<button
				class="category-tab"
				class:active={selectedCategory === 'tous'}
				onclick={() => selectedCategory = 'tous'}
			>
				Tous
			</button>
			<button
				class="category-tab"
				class:active={selectedCategory === 'pains'}
				onclick={() => selectedCategory = 'pains'}
			>
				Pains
			</button>
			<button
				class="category-tab"
				class:active={selectedCategory === 'viennoiseries'}
				onclick={() => selectedCategory = 'viennoiseries'}
			>
				Viennoiseries
			</button>
			<button
				class="category-tab"
				class:active={selectedCategory === 'patisseries'}
				onclick={() => selectedCategory = 'patisseries'}
			>
				Pâtisseries
			</button>
			<button
				class="category-tab"
				class:active={selectedCategory === 'sandwichs'}
				onclick={() => selectedCategory = 'sandwichs'}
			>
				Sandwichs & Snacking
			</button>
		</div>

		<div class="products-grid-clean">
			{#if filteredProducts.length === 0}
				<div class="no-results">
					<p>Aucun produit trouvé.</p>
				</div>
			{:else}
			{#each filteredProducts as product (product.id)}
				<div class="product-item">
					<div class="product-image-container">
						<img src={product.image} alt={product.name}>
					</div>
					<h3 class="product-name">{product.name}</h3>
					<p class="product-price">{product.price.toFixed(2)} €</p>
				</div>
			{/each}
			{/if}
		</div>
	</div>
</section>

<style>
.products-section {
	padding: 80px 5%;
	background: #ffffff;
	min-height: calc(100vh - 73px);
}

.products-page {
	padding-top: 140px;
}

.products-container {
	max-width: 1400px;
	margin: 0 auto;
}

.products-header {
	text-align: center;
	margin-bottom: 3rem;
}

.products-title {
	font-family: 'Playfair Display', serif;
	font-size: 2.5rem;
	font-weight: 600;
	color: #1a1a1a;
	margin: 0;
	letter-spacing: -0.5px;
}

.category-tabs {
	display: flex;
	gap: 0.5rem;
	margin-bottom: 3rem;
	flex-wrap: wrap;
}

.category-tab {
	background: transparent;
	border: 1px solid #d0d0d0;
	padding: 10px 24px;
	font-family: 'Inter', sans-serif;
	font-size: 14px;
	color: #333;
	cursor: pointer;
	transition: all 0.2s ease;
}

.category-tab:hover {
	border-color: #1a1a1a;
}

.category-tab.active {
	background: #000000;
	color: #ffffff;
	border-color: #000000;
}

.products-grid-clean {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 2rem 1.5rem;
}

.product-item {
	display: block;
}

.product-image-container {
	position: relative;
	width: 100%;
	overflow: hidden;
	border-radius: 3px;
}

.product-image-container img {
	width: 100%;
	aspect-ratio: 1 / 1;
	object-fit: cover;
	display: block;
	transition: transform 0.3s ease;
}

.product-item:hover .product-image-container img {
	transform: scale(1.05);
}

.product-name {
	font-family: 'Inter', sans-serif;
	font-size: 15px;
	font-weight: 400;
	color: #1a1a1a;
	margin-top: 14px;
	text-align: left;
	line-height: 1.4;
}

.product-price {
	font-family: 'Inter', sans-serif;
	font-size: 14px;
	font-weight: 600;
	color: #ff6b35;
	margin-top: 8px;
	text-align: left;
}

.search-info {
	display: flex;
	justify-content: space-between;
	align-items: center;
	background: #f5f5f5;
	padding: 1rem 1.5rem;
	border-radius: 4px;
	margin-bottom: 2rem;
}

.search-info p {
	margin: 0;
	font-family: 'Inter', sans-serif;
	font-size: 14px;
	color: #333;
}

.clear-search {
	background: transparent;
	border: 1px solid #d0d0d0;
	padding: 8px 16px;
	font-family: 'Inter', sans-serif;
	font-size: 13px;
	color: #333;
	cursor: pointer;
	border-radius: 4px;
	transition: all 0.2s ease;
}

.clear-search:hover {
	border-color: #1a1a1a;
	background: #ffffff;
}

.no-results {
	grid-column: 1 / -1;
	text-align: center;
	padding: 4rem 2rem;
}

.no-results p {
	font-family: 'Inter', sans-serif;
	font-size: 16px;
	color: #666;
	margin: 0;
}

@media (max-width: 1024px) {
	.products-grid-clean {
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}
}

@media (max-width: 768px) {
	.products-section {
		padding: 60px 5%;
	}

	.products-page {
		padding-top: 120px;
	}

	.products-title {
		font-size: 2rem;
	}

	.products-grid-clean {
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem 1rem;
	}

	.product-name {
		font-size: 14px;
		margin-top: 10px;
	}

	.category-tab {
		font-size: 13px;
		padding: 8px 16px;
	}
}

@media (max-width: 480px) {
	.products-grid-clean {
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	.products-title {
		font-size: 1.8rem;
	}
}
</style>
