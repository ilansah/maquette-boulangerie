<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';

	const testimonials = [
		{ text: 'Excellente boulangerie ! Le pain est délicieux et toujours frais. Le personnel est très accueillant et professionnel. Je recommande vivement !', author: 'Sophie Martin', rating: 5 },
		{ text: 'Les meilleurs croissants de la région ! Croustillants à l\'extérieur, moelleux à l\'intérieur. Une qualité irréprochable depuis des années.', author: 'Jean Dupont', rating: 5 },
		{ text: 'Une boulangerie artisanale comme on en trouve plus. Produits de qualité, pain traditionnel excellent. Service impeccable !', author: 'Marie Leblanc', rating: 5 }
	];
</script>

<section class="testimonials">
	<div class="testimonials-header reveal-element" use:scrollReveal>
		<h2>Ils Nous Font Confiance</h2>
		<div class="google-badge">
			<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
				<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
				<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
				<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
			</svg>
			<div class="badge-text">
				<span class="badge-stars">★★★★★</span>
				<span class="badge-rating">4.9/5 sur Google</span>
			</div>
		</div>
	</div>
	<div class="testimonials-grid">
		{#each testimonials as testimonial, i}
			<div class="testimonial-card reveal-element" use:scrollReveal={{ delay: i * 100 }}>
				<div class="card-header">
					<div class="avatar">{testimonial.author.charAt(0)}</div>
					<div class="author-info">
						<p class="testimonial-author">{testimonial.author}</p>
						<div class="stars">
							{#each Array(testimonial.rating) as _}
								<svg width="16" height="16" viewBox="0 0 24 24" fill="#FBBC05" stroke="none">
									<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
								</svg>
							{/each}
						</div>
					</div>
					<svg class="google-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
						<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
						<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
						<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
					</svg>
				</div>
				<p class="testimonial-text">{testimonial.text}</p>
			</div>
		{/each}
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

.testimonials {
	padding: 100px 5%;
	background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
	position: relative;
	overflow: hidden;
}

.testimonials::before {
	content: '';
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b35' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
	opacity: 1;
}

.testimonials-header {
	text-align: center;
	margin-bottom: 4rem;
}

.testimonials-header h2 {
	font-family: 'Playfair Display', serif;
	font-size: 3rem;
	color: #ffffff;
	font-weight: 700;
	margin-bottom: 1.5rem;
}

.google-badge {
	display: inline-flex;
	align-items: center;
	gap: 1rem;
	background: #ffffff;
	padding: 1rem 2rem;
	border-radius: 50px;
	box-shadow: 0 4px 20px rgba(255, 107, 53, 0.15);
	margin-top: 1rem;
	border: 2px solid rgba(255, 107, 53, 0.1);
}

.badge-text {
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}

.badge-stars {
	color: #FBBC05;
	font-size: 1.125rem;
	letter-spacing: 2px;
}

.badge-rating {
	font-size: 0.875rem;
	color: #5f6368;
	font-weight: 500;
}

.testimonials-grid {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
	gap: 2rem;
	max-width: 1400px;
	margin: 0 auto;
}

.testimonial-card {
	background: rgba(255, 255, 255, 0.08);
	backdrop-filter: blur(10px);
	padding: 2rem;
	border-radius: 16px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
	transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	border: 1px solid rgba(255, 255, 255, 0.1);
}

.testimonial-card:hover {
	transform: translateY(-6px);
	box-shadow: 0 8px 32px rgba(255, 107, 53, 0.4);
	border-color: rgba(255, 107, 53, 0.5);
	background: rgba(255, 255, 255, 0.12);
}

.card-header {
	display: flex;
	align-items: center;
	gap: 1rem;
	margin-bottom: 1.25rem;
	position: relative;
}

.avatar {
	width: 48px;
	height: 48px;
	border-radius: 50%;
	background: linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	color: #ffffff;
	font-weight: 700;
	font-size: 1.25rem;
	flex-shrink: 0;
}

.author-info {
	flex: 1;
}

.testimonial-author {
	font-weight: 600;
	color: #ffffff;
	margin-bottom: 0.25rem;
	font-size: 1rem;
}

.stars {
	display: flex;
	gap: 0.2rem;
}

.google-icon {
	flex-shrink: 0;
}

.testimonial-text {
	font-size: 1rem;
	color: rgba(255, 255, 255, 0.85);
	line-height: 1.7;
	text-align: left;
}

@media (max-width: 768px) {
	.testimonials {
		padding: 60px 5%;
	}

	.testimonials-header h2 {
		font-size: 2rem;
	}

	.google-badge {
		padding: 0.75rem 1.5rem;
		gap: 0.75rem;
	}

	.testimonials-grid {
		grid-template-columns: 1fr;
		gap: 1.5rem;
	}

	.testimonial-card {
		padding: 1.5rem;
	}

	.avatar {
		width: 40px;
		height: 40px;
		font-size: 1rem;
	}
}
</style>
