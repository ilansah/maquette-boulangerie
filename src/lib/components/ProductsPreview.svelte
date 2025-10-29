<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';

	const products = [
		{
			id: 1,
			name: 'Pain Spécial du Jour',
			image: 'https://images.unsplash.com/photo-1691862469586-9c7c183b27b7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
			isNew: true
		},
		{
			id: 2,
			name: 'Croissants Pur Beurre',
			image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop',
			isNew: false
		},
		{
			id: 3,
			name: 'Cookies Maison',
			image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop',
			isNew: true
		},
		{
			id: 4,
			name: 'Gâteau d\'Anniversaire Personnalisé',
			image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop',
			isNew: true
		}
	];
</script>

<section id="produits" class="products-section">
	<div class="products-container">
		<h2 class="products-title-simple reveal-element" use:scrollReveal>Nos Produits</h2>

		<div class="products-grid-preview">
			{#each products as product, i}
				<div class="product-item reveal-element" use:scrollReveal={{ delay: i * 100 }}>
					<div class="product-image-container">
						{#if product.isNew}
							<span class="badge-new">Nouveauté</span>
						{/if}
						<img src={product.image} alt={product.name}>
					</div>
					<h3 class="product-name">{product.name}</h3>
				</div>
			{/each}
		</div>

		<div class="view-more-container reveal-element" use:scrollReveal={{ delay: 400 }}>
			<a href="/produits" class="view-more-btn">Voir plus</a>
		</div>
	</div>
</section>

<style>
.reveal-element {
	opacity: 0;
	transform: translateY(30px);
	transition: opacity var(--reveal-duration, 800ms) ease,
	            transform var(--reveal-duration, 800ms) ease;
}

.reveal-element :global(.revealed),
.reveal-element:global(.revealed) {
	opacity: 1;
	transform: translateY(0);
}

.products-section {
	padding: 80px 5%;
	background: #ffffff;
}

.products-container {
	max-width: 1400px;
	margin: 0 auto;
}

.products-title-simple {
	font-family: 'Playfair Display', serif;
	font-size: 2.5rem;
	font-weight: 600;
	color: #1a1a1a;
	margin: 0 0 3rem 0;
	text-align: center;
	letter-spacing: -0.5px;
}

.products-grid-preview {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 2rem 1.5rem;
	margin-bottom: 3rem;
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
	transition: transform 0.3s ease, opacity 0.3s ease;
}

.product-item:hover .product-image-container img {
	transform: scale(1.05);
}

.badge-new {
	position: absolute;
	top: 0;
	left: 0;
	background: #000000;
	color: #ffffff;
	font-size: 12px;
	font-weight: 500;
	padding: 8px 16px;
	font-family: 'Inter', sans-serif;
	text-transform: uppercase;
	letter-spacing: 0.3px;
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

.view-more-container {
	text-align: center;
	margin-top: 2rem;
}

.view-more-btn {
	display: inline-block;
	background: #000000;
	color: #ffffff;
	font-family: 'Inter', sans-serif;
	font-size: 15px;
	font-weight: 500;
	padding: 14px 40px;
	text-decoration: none;
	transition: all 0.3s ease;
	border: 2px solid #000000;
}

.view-more-btn:hover {
	background: #ffffff;
	color: #000000;
}

@media (max-width: 1024px) {
	.products-grid-preview {
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}
}

@media (max-width: 768px) {
	.products-section {
		padding: 60px 5%;
	}

	.products-title-simple {
		font-size: 2rem;
	}

	.products-grid-preview {
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem 1rem;
	}

	.product-name {
		font-size: 14px;
		margin-top: 10px;
	}
}

@media (max-width: 480px) {
	.products-grid-preview {
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	.products-title-simple {
		font-size: 1.8rem;
	}

	.view-more-btn {
		font-size: 14px;
		padding: 12px 32px;
	}
}
</style>
