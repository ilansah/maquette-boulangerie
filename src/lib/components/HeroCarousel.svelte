<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	let currentSlide = $state(0);
	let autoplayInterval: ReturnType<typeof setInterval>;
	let isHovering = $state(false);

	const slides = [
		{
			title: 'Pains',
			subtitle: 'NOS INCONTOURNABLES',
			description: 'Découvrez nos pains artisanaux pétris et façonnés à la main chaque matin',
			image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop',
			bg: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&h=900&fit=crop',
			category: 'pains'
		},
		{
			title: 'Viennoiseries',
			subtitle: 'NOS DÉLICES',
			description: 'Croissants et pains au chocolat au beurre AOP, feuilletés à la perfection',
			image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop',
			bg: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1600&h=900&fit=crop',
			category: 'viennoiseries'
		},
		{
			title: 'Sandwichs',
			subtitle: 'NOS ICONIQUES',
			description: 'Sandwichs frais préparés quotidiennement avec des ingrédients de qualité',
			image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800&h=600&fit=crop',
			bg: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=1600&h=900&fit=crop',
			category: 'sandwichs'
		}
	];

	function showSlide(index: number) {
		if (index >= slides.length) {
			currentSlide = 0;
		} else if (index < 0) {
			currentSlide = slides.length - 1;
		} else {
			currentSlide = index;
		}
	}

	function nextSlide() {
		showSlide(currentSlide + 1);
	}

	function prevSlide() {
		showSlide(currentSlide - 1);
	}

	function startAutoplay() {
		autoplayInterval = setInterval(() => {
			if (!isHovering) {
				nextSlide();
			}
		}, 5000);
	}

	onMount(() => {
		startAutoplay();
	});

	onDestroy(() => {
		if (autoplayInterval) {
			clearInterval(autoplayInterval);
		}
	});
</script>

<section
	id="accueil"
	class="hero-carousel"
	aria-label="Carrousel de produits"
	onmouseenter={() => isHovering = true}
	onmouseleave={() => isHovering = false}
>
	{#each slides as slide, index}
		<div class="carousel-slide" class:active={currentSlide === index}>
			<div class="carousel-bg" style="background-image: url('{slide.bg}');"></div>
			<div class="carousel-container">
				<div class="carousel-image">
					<img src={slide.image} alt={slide.title}>
				</div>
				<div class="carousel-content">
					<span class="carousel-subtitle">{slide.subtitle}</span>
					<h1 class="carousel-title">{slide.title}</h1>
					<p class="carousel-description">{slide.description}</p>
					<a href="/produits?category={slide.category}" class="carousel-btn">Découvrir</a>
				</div>
			</div>
		</div>
	{/each}

	<!-- Navigation -->
	<button class="carousel-nav carousel-prev" onclick={prevSlide} aria-label="Précédent">
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<polyline points="15 18 9 12 15 6"></polyline>
		</svg>
	</button>
	<button class="carousel-nav carousel-next" onclick={nextSlide} aria-label="Suivant">
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
			<polyline points="9 18 15 12 9 6"></polyline>
		</svg>
	</button>

	<!-- Indicators -->
	<div class="carousel-indicators">
		{#each slides as _, index}
			<button
				class="indicator"
				class:active={currentSlide === index}
				onclick={() => showSlide(index)}
				aria-label="Aller à la diapositive {index + 1}"
			></button>
		{/each}
	</div>
</section>

<style>
.hero-carousel {
	position: relative;
	height: 100vh;
	margin-top: 73px;
	overflow: hidden;
	background-color: #000;
}

.carousel-slide {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	opacity: 0;
	visibility: hidden;
	transition: opacity 0.8s ease;
}

.carousel-slide.active {
	opacity: 1;
	visibility: visible;
}

.carousel-bg {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-size: cover;
	background-position: center;
	filter: blur(8px) brightness(0.4);
	transform: scale(1.1);
}

.carousel-container {
	position: relative;
	height: 100%;
	max-width: 1400px;
	margin: 0 auto;
	padding: 0 5%;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 4rem;
	z-index: 1;
}

.carousel-image {
	flex: 1;
	max-width: 600px;
	opacity: 0;
	animation: slideInLeft 1s ease forwards 0.3s;
}

.carousel-image img {
	width: 100%;
	height: auto;
	border-radius: 20px;
	box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.carousel-content {
	flex: 1;
	color: #ffffff;
	opacity: 0;
	animation: slideInRight 1s ease forwards 0.5s;
}

.carousel-subtitle {
	display: block;
	font-size: 0.9rem;
	font-weight: 600;
	color: #ff6b35;
	letter-spacing: 3px;
	margin-bottom: 1rem;
	text-transform: uppercase;
}

.carousel-title {
	font-family: 'Playfair Display', serif;
	font-size: 5rem;
	font-weight: 800;
	line-height: 1.1;
	margin-bottom: 1.5rem;
	letter-spacing: -2px;
}

.carousel-description {
	font-size: 1.3rem;
	line-height: 1.6;
	margin-bottom: 2.5rem;
	max-width: 500px;
	opacity: 0.95;
}

.carousel-btn {
	display: inline-block;
	background: #ff6b35;
	color: #ffffff;
	padding: 1rem 3rem;
	text-decoration: none;
	font-weight: 600;
	font-size: 1rem;
	border-radius: 4px;
	transition: all 0.3s ease;
	border: 2px solid #ff6b35;
}

.carousel-btn:hover {
	background: transparent;
	border-color: #ffffff;
}

.carousel-nav {
	position: absolute;
	top: 50%;
	transform: translateY(-50%);
	background: rgba(255, 255, 255, 0.1);
	backdrop-filter: blur(10px);
	border: 1px solid rgba(255, 255, 255, 0.2);
	width: 50px;
	height: 50px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: pointer;
	z-index: 10;
	transition: all 0.3s ease;
	color: #ffffff;
}

.carousel-nav:hover {
	background: rgba(255, 107, 53, 0.9);
	border-color: #ff6b35;
}

.carousel-prev {
	left: 2rem;
}

.carousel-next {
	right: 2rem;
}

.carousel-indicators {
	position: absolute;
	bottom: 3rem;
	left: 50%;
	transform: translateX(-50%);
	display: flex;
	gap: 1rem;
	z-index: 10;
}

.indicator {
	width: 40px;
	height: 4px;
	background: rgba(255, 255, 255, 0.4);
	border: none;
	cursor: pointer;
	transition: all 0.3s ease;
	border-radius: 2px;
}

.indicator.active {
	background: #ff6b35 !important;
	width: 60px;
}

@keyframes slideInLeft {
	from {
		opacity: 0;
		transform: translateX(-60px);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
}

@keyframes slideInRight {
	from {
		opacity: 0;
		transform: translateX(60px);
	}
	to {
		opacity: 1;
		transform: translateX(0);
	}
}

@media (max-width: 768px) {
	.carousel-container {
		flex-direction: column;
		justify-content: center;
		gap: 2rem;
		padding: 2rem 5%;
	}

	.carousel-image {
		max-width: 100%;
		order: 2;
	}

	.carousel-content {
		order: 1;
		text-align: center;
	}

	.carousel-title {
		font-size: 3rem;
	}

	.carousel-description {
		font-size: 1rem;
		margin-left: auto;
		margin-right: auto;
	}
}
</style>
