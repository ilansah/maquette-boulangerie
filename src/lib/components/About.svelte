<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';
</script>

<section id="about" class="about">
	<div class="about-content">
		<div class="about-text reveal-element" use:scrollReveal>
			<h2>Notre Savoir-Faire</h2>
			<p>Depuis 2019, notre boulangerie familiale perpétue la tradition artisanale. Chaque pain est pétri, façonné et cuit sur place chaque matin par nos artisans boulangers passionnés.</p>
			<p><strong>Nous utilisons des farines locales et du beurre AOP pour garantir des produits authentiques.</strong></p>
			<div class="features">
				<div class="feature">
					<svg class="feature-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
					<span>Pétrissage et façonnage à la main</span>
				</div>
				<div class="feature">
					<svg class="feature-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
					<span>Farines locales & beurre AOP</span>
				</div>
				<div class="feature">
					<svg class="feature-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
						<polyline points="20 6 9 17 4 12"></polyline>
					</svg>
					<span>Cuisson au four traditionnel</span>
				</div>
			</div>
		</div>
		<div class="about-image reveal-element" use:scrollReveal={{ delay: 200 }}>
			<img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&h=400&fit=crop" alt="Artisan boulanger au travail">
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

.about {
	padding: 100px 5%;
	background: white;
	border-top: 1px solid #e5e5e5;
	position: relative;
}

.about::before {
	content: '';
	position: absolute;
	top: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 80px;
	height: 1px;
	background: #ff6b35;
}

.about-content {
	max-width: 1200px;
	margin: 0 auto;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 4rem;
	align-items: center;
}

.about-text h2 {
	font-family: 'Playfair Display', serif;
	font-size: 2.8rem;
	margin-bottom: 1.5rem;
	color: #1a1a1a;
	font-weight: 700;
	letter-spacing: -0.5px;
}

.about-text p {
	font-size: 1.05rem;
	line-height: 1.8;
	color: #666;
	margin-bottom: 1.5rem;
}

.features {
	display: flex;
	flex-direction: column;
	gap: 1rem;
	margin-top: 2rem;
}

.feature {
	display: flex;
	align-items: center;
	gap: 1rem;
	font-size: 1rem;
	color: #333;
	padding: 1rem;
	background: transparent;
	margin-bottom: 1rem;
}

.feature-icon {
	color: #ff6b35;
	stroke: #ff6b35;
	flex-shrink: 0;
}

.about-image {
	position: relative;
}

.about-image img {
	width: 100%;
	height: 400px;
	object-fit: cover;
	border-radius: 15px;
	box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
	.about-content {
		grid-template-columns: 1fr;
		gap: 2rem;
	}

	.about-text {
		text-align: center;
	}

	.about-image img {
		height: 300px;
	}

	.features {
		align-items: center;
	}
}
</style>
