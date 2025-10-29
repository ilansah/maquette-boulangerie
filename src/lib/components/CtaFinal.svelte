<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';
</script>

<section id="contact" class="cta-final">
	<div class="cta-content">
		<h2 class="reveal-element" use:scrollReveal>Passez nous voir dès aujourd'hui !</h2>
		<p class="reveal-element" use:scrollReveal={{ delay: 100 }}>Du pain chaud, pétri avec passion chaque matin à Lillers</p>
		<div class="cta-info">
			<div class="cta-item reveal-element" use:scrollReveal={{ delay: 200 }}>
				<svg class="cta-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="12" cy="12" r="10"></circle>
					<polyline points="12 6 12 12 16 14"></polyline>
				</svg>
				<p><strong>Horaires</strong><br>Mar - Lun: 05h30 - 20h00<br>Mercredi: Fermé<br>Dimanche: 06h00 - 20h00</p>
			</div>
			<div class="cta-item reveal-element" use:scrollReveal={{ delay: 300 }}>
				<svg class="cta-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
					<circle cx="12" cy="10" r="3"></circle>
				</svg>
				<p><strong>Adresse</strong><br>11 Rue du Maréchal de Lattre de Tassigny<br>62190 Lillers</p>
			</div>
			<div class="cta-item reveal-element" use:scrollReveal={{ delay: 400 }}>
				<svg class="cta-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
				</svg>
				<p><strong>Contact</strong><br>03 21 57 20 73<br></p>
			</div>
		</div>
	</div>

	<div class="map-section">
		<h3 class="map-title reveal-element" use:scrollReveal={{ delay: 600 }}>Nous Trouver</h3>
		<div class="map-container reveal-element" use:scrollReveal={{ delay: 700 }}>
			<iframe
				src="https://maps.google.com/maps?q=11+Rue+du+Mar%C3%A9chal+de+Lattre+de+Tassigny,+62190+Lillers&t=&z=15&ie=UTF8&iwloc=&output=embed"
				width="100%"
				height="450"
				style="border:0;"
				title="Carte de localisation"
				allowfullscreen={true}
				loading="lazy">
			</iframe>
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

.cta-final {
	padding: 100px 5%;
	background:
		linear-gradient(135deg, rgba(26, 26, 26, 0.92), rgba(44, 44, 44, 0.95)),
		url('https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1600&h=600&fit=crop');
	background-size: cover;
	background-position: center;
	color: #ffffff;
	text-align: center;
	border-top: 2px solid #ff6b35;
}

.cta-content h2 {
	font-family: 'Playfair Display', serif;
	font-size: 2.8rem;
	margin-bottom: 1rem;
	font-weight: 700;
}

.cta-content > p {
	font-size: 1.3rem;
	margin-bottom: 3rem;
	opacity: 0.95;
}

.cta-info {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 2rem;
	max-width: 1000px;
	margin: 0 auto 2rem;
}

.cta-item {
	background: rgba(255,255,255,0.15);
	backdrop-filter: blur(10px);
	padding: 2rem;
	border-radius: 15px;
	transition: all 0.3s;
	text-align: center;
}

.cta-item:hover {
	background: rgba(255,255,255,0.25);
	transform: scale(1.05);
}

.cta-icon {
	color: #ff6b35;
	stroke: #ff6b35;
	width: 32px;
	height: 32px;
	display: block;
	margin: 0 auto 1rem;
}

.cta-item p {
	line-height: 1.8;
	text-align: center;
}

.map-section {
	max-width: 1200px;
	margin: 4rem auto 0;
	padding: 0 2rem;
}

.map-title {
	font-family: 'Playfair Display', serif;
	font-size: 2.2rem;
	color: #ffffff;
	font-weight: 700;
	text-align: center;
	margin-bottom: 2rem;
}

.map-container {
	border-radius: 20px;
	overflow: hidden;
	box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
	border: 2px solid rgba(255, 107, 53, 0.3);
}

@media (max-width: 768px) {
	.map-section {
		padding: 0 1rem;
	}

	.map-title {
		font-size: 1.8rem;
	}

	.map-container iframe {
		height: 350px;
	}
}
</style>
