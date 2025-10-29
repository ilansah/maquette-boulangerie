<script lang="ts">
	import { page } from '$app/stores';
</script>

<svelte:head>
	<title>Page non trouvée - Créa'Pain</title>
</svelte:head>

<div class="error-page">
	<div class="bread-container">
		<div class="bread-illustration">
			<svg viewBox="0 0 200 150" class="bread-svg">
				<ellipse cx="100" cy="75" rx="80" ry="60" fill="#d4a574" />
				<ellipse cx="100" cy="70" rx="75" ry="50" fill="#e8c39e" />
				<path d="M 40 70 Q 100 50 160 70" fill="#c89968" opacity="0.3"/>
				<path d="M 50 80 Q 100 65 150 80" fill="#c89968" opacity="0.3"/>
				<circle cx="60" cy="65" r="4" fill="#a67c52" opacity="0.6"/>
				<circle cx="85" cy="58" r="3" fill="#a67c52" opacity="0.6"/>
				<circle cx="115" cy="60" r="4" fill="#a67c52" opacity="0.6"/>
				<circle cx="140" cy="68" r="3" fill="#a67c52" opacity="0.6"/>
				<circle cx="75" cy="75" r="3" fill="#a67c52" opacity="0.6"/>
				<circle cx="125" cy="77" r="4" fill="#a67c52" opacity="0.6"/>
			</svg>
		</div>
	</div>

	<div class="error-content">
		<div class="error-number">{$page.status}</div>
		<h1>
			{#if $page.status === 404}
				Oups ! Cette page s'est fait la malle...
			{:else}
				Une erreur est survenue
			{/if}
		</h1>
		<p>
			{#if $page.status === 404}
				On dirait que cette page a été mangée ! Comme nos pains chauds, elle n'existe plus.
			{:else}
				Quelque chose ne va pas, mais on va arranger ça.
			{/if}
		</p>
		<div class="button-group">
			<a href="/" class="home-btn">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
					<polyline points="9 22 9 12 15 12 15 22"></polyline>
				</svg>
				Retour à l'accueil
			</a>
			<a href="/produits" class="products-btn">
				Voir nos produits
			</a>
		</div>
	</div>
</div>

<style>
.error-page {
	min-height: 100vh;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background:
		radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.1) 0%, transparent 50%),
		radial-gradient(circle at 80% 80%, rgba(255, 107, 53, 0.08) 0%, transparent 50%),
		linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%);
	padding: 2rem;
	position: relative;
	overflow: hidden;
}

.error-page::before {
	content: '';
	position: absolute;
	top: -50%;
	left: -50%;
	width: 200%;
	height: 200%;
	background:
		repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(255, 107, 53, 0.03) 2px,
			rgba(255, 107, 53, 0.03) 4px
		);
	animation: grain 8s steps(10) infinite;
}

@keyframes grain {
	0%, 100% { transform: translate(0, 0); }
	10% { transform: translate(-5%, -10%); }
	30% { transform: translate(3%, -15%); }
	50% { transform: translate(12%, 9%); }
	70% { transform: translate(9%, 4%); }
	90% { transform: translate(-1%, 7%); }
}

.bread-container {
	margin-bottom: 2rem;
	animation: float 3s ease-in-out infinite;
}

@keyframes float {
	0%, 100% { transform: translateY(0px) rotate(-5deg); }
	50% { transform: translateY(-20px) rotate(5deg); }
}

.bread-illustration {
	position: relative;
}

.bread-svg {
	width: 200px;
	height: 150px;
	filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.5));
}

.bread-svg ellipse,
.bread-svg path,
.bread-svg circle {
	animation: breadGlow 2s ease-in-out infinite alternate;
}

@keyframes breadGlow {
	from { filter: brightness(1); }
	to { filter: brightness(1.1); }
}

.error-content {
	text-align: center;
	color: white;
	max-width: 600px;
	z-index: 1;
	animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
	from {
		opacity: 0;
		transform: translateY(30px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

.error-number {
	font-size: 10rem;
	font-weight: 800;
	margin: 0;
	background: linear-gradient(135deg, #ff6b35 0%, #ffa500 100%);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
	background-clip: text;
	font-family: 'Playfair Display', serif;
	line-height: 1;
	text-shadow: 0 0 80px rgba(255, 107, 53, 0.5);
	animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
	0%, 100% { transform: scale(1); }
	50% { transform: scale(1.05); }
}

.error-content h1 {
	font-family: 'Playfair Display', serif;
	font-size: 2.5rem;
	margin: 2rem 0 1rem;
	color: white;
	font-weight: 700;
}

.error-content p {
	font-size: 1.2rem;
	margin: 1.5rem 0 3rem;
	color: rgba(255, 255, 255, 0.7);
	line-height: 1.8;
}

.button-group {
	display: flex;
	gap: 1rem;
	justify-content: center;
	flex-wrap: wrap;
}

.home-btn, .products-btn {
	display: inline-flex;
	align-items: center;
	gap: 0.5rem;
	padding: 1rem 2rem;
	text-decoration: none;
	border-radius: 50px;
	font-weight: 600;
	font-size: 1rem;
	transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	position: relative;
	overflow: hidden;
}

.home-btn {
	background: linear-gradient(135deg, #ff6b35 0%, #ff8c5a 100%);
	color: white;
	box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
}

.home-btn::before {
	content: '';
	position: absolute;
	top: 0;
	left: -100%;
	width: 100%;
	height: 100%;
	background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
	transition: left 0.5s;
}

.home-btn:hover::before {
	left: 100%;
}

.home-btn:hover {
	transform: translateY(-3px);
	box-shadow: 0 15px 40px rgba(255, 107, 53, 0.5);
}

.products-btn {
	background: transparent;
	color: white;
	border: 2px solid rgba(255, 255, 255, 0.3);
}

.products-btn:hover {
	background: rgba(255, 255, 255, 0.1);
	border-color: #ff6b35;
	transform: translateY(-3px);
	box-shadow: 0 10px 30px rgba(255, 107, 53, 0.2);
}

@media (max-width: 768px) {
	.error-number {
		font-size: 6rem;
	}

	.error-content h1 {
		font-size: 1.8rem;
	}

	.error-content p {
		font-size: 1rem;
	}

	.bread-svg {
		width: 150px;
		height: 110px;
	}

	.button-group {
		flex-direction: column;
		width: 100%;
	}

	.home-btn, .products-btn {
		width: 100%;
		justify-content: center;
	}
}
</style>
