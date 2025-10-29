<script lang="ts">
	import { goto } from '$app/navigation';
	import { products, type Product } from '$lib/stores/products-api';

	let searchQuery = $state('');
	let isOpen = $state(false);
	let suggestions = $state<Product[]>([]);
	let productList = $state<Product[]>([]);
	let searchInput = $state<HTMLInputElement | undefined>(undefined);
	let searchContainer = $state<HTMLDivElement | undefined>(undefined);

	// Charger les produits
	$effect(() => {
		const unsubscribe = products.subscribe(value => {
			productList = value;
		});
		return unsubscribe;
	});

	// Normaliser les chaînes (enlever les accents)
	function normalize(str: string): string {
		return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
	}

	// Mettre à jour les suggestions en temps réel
	$effect(() => {
		if (searchQuery.trim().length >= 1) {
			const query = normalize(searchQuery);
			suggestions = productList.filter(p => {
				const normalizedName = normalize(p.name);
				const normalizedCategory = normalize(p.category);
				return normalizedName.includes(query) || normalizedCategory.includes(query);
			}).slice(0, 5); // Limiter à 5 suggestions
		} else {
			suggestions = [];
		}
	});

	function handleSearch(e: Event) {
		e.preventDefault();
		if (searchQuery.trim()) {
			goto(`/produits?search=${encodeURIComponent(searchQuery.trim())}`);
			isOpen = false;
			searchQuery = '';
			suggestions = [];
		}
	}

	function selectSuggestion(product: Product) {
		goto(`/produits?search=${encodeURIComponent(product.name)}`);
		isOpen = false;
		searchQuery = '';
		suggestions = [];
	}

	function toggleSearch() {
		isOpen = !isOpen;
		if (!isOpen) {
			searchQuery = '';
			suggestions = [];
		} else {
			// Focus automatique sur l'input quand on ouvre la recherche
			setTimeout(() => {
				searchInput?.focus();
			}, 50);
		}
	}

	// Fermer la recherche quand on clique en dehors
	function handleClickOutside(event: MouseEvent) {
		if (isOpen && searchContainer && !searchContainer.contains(event.target as Node)) {
			isOpen = false;
			searchQuery = '';
			suggestions = [];
		}
	}

	// Ajouter/retirer l'écouteur d'événement
	$effect(() => {
		if (isOpen) {
			setTimeout(() => {
				document.addEventListener('click', handleClickOutside);
			}, 0);
		}

		return () => {
			document.removeEventListener('click', handleClickOutside);
		};
	});
</script>

<div class="search-container" bind:this={searchContainer}>
	<button class="search-toggle" onclick={toggleSearch} aria-label="Rechercher">
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<circle cx="11" cy="11" r="8"></circle>
			<path d="m21 21-4.35-4.35"></path>
		</svg>
	</button>

	{#if isOpen}
		<div class="search-dropdown">
			<form onsubmit={handleSearch}>
				<input
					type="text"
					bind:value={searchQuery}
					bind:this={searchInput}
					placeholder="Rechercher un produit..."
					class="search-input"
				/>
				<button type="submit" class="search-submit" aria-label="Lancer la recherche">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<circle cx="11" cy="11" r="8"></circle>
						<path d="m21 21-4.35-4.35"></path>
					</svg>
				</button>
			</form>

			{#if suggestions.length > 0}
				<div class="suggestions">
					{#each suggestions as product (product.id)}
						<button class="suggestion-item" onclick={() => selectSuggestion(product)}>
							<img src={product.image} alt={product.name} class="suggestion-image">
							<div class="suggestion-info">
								<span class="suggestion-name">{product.name}</span>
								<span class="suggestion-category">{product.category}</span>
							</div>
							<span class="suggestion-price">{product.price.toFixed(2)} €</span>
						</button>
					{/each}
				</div>
			{:else if searchQuery.trim().length >= 1}
				<div class="no-suggestions">
					<p>Aucun produit trouvé</p>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
.search-container {
	position: relative;
}

.search-toggle {
	background: transparent;
	border: none;
	color: rgba(255, 255, 255, 0.85);
	cursor: pointer;
	padding: 0.5rem;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: color 0.3s ease;
}

.search-toggle:hover {
	color: #ff6b35;
}

.search-dropdown {
	position: absolute;
	top: calc(100% + 1rem);
	right: 0;
	background: #ffffff;
	border-radius: 4px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
	padding: 0.5rem;
	min-width: 300px;
	animation: slideDown 0.2s ease;
}

@keyframes slideDown {
	from {
		opacity: 0;
		transform: translateY(-10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.search-dropdown form {
	display: flex;
	align-items: center;
	gap: 0.5rem;
}

.search-input {
	flex: 1;
	padding: 0.75rem 1rem;
	border: 1px solid #d0d0d0;
	border-radius: 4px;
	font-family: 'Inter', sans-serif;
	font-size: 14px;
	color: #1a1a1a;
	outline: none;
	transition: border-color 0.2s ease;
}

.search-input:focus {
	border-color: #ff6b35;
}

.search-submit {
	background: #ff6b35;
	border: none;
	color: #ffffff;
	padding: 0.75rem;
	border-radius: 4px;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: background 0.2s ease;
}

.search-submit:hover {
	background: #e85a28;
}

.suggestions {
	margin-top: 0.5rem;
	border-top: 1px solid #e0e0e0;
	padding-top: 0.5rem;
	max-height: 400px;
	overflow-y: auto;
}

.suggestion-item {
	width: 100%;
	display: flex;
	align-items: center;
	gap: 1rem;
	padding: 0.75rem;
	border: none;
	background: transparent;
	cursor: pointer;
	border-radius: 4px;
	transition: background 0.2s ease;
	text-align: left;
}

.suggestion-item:hover {
	background: #f5f5f5;
}

.suggestion-image {
	width: 50px;
	height: 50px;
	object-fit: cover;
	border-radius: 4px;
}

.suggestion-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}

.suggestion-name {
	font-size: 14px;
	font-weight: 500;
	color: #1a1a1a;
}

.suggestion-category {
	font-size: 12px;
	color: #ff6b35;
	text-transform: capitalize;
}

.suggestion-price {
	font-size: 14px;
	font-weight: 600;
	color: #1a1a1a;
}

.no-suggestions {
	margin-top: 0.5rem;
	padding: 1rem;
	text-align: center;
	border-top: 1px solid #e0e0e0;
}

.no-suggestions p {
	color: #666;
	font-size: 14px;
	margin: 0;
}

@media (max-width: 768px) {
	.search-dropdown {
		min-width: 250px;
		right: -5%;
	}
}
</style>
