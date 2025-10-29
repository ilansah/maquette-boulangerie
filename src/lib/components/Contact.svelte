<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';
</script>

<section id="carte" class="contact">
	<h2 class="reveal-element" use:scrollReveal>Nous Trouver</h2>

	<div class="map-container reveal-element" use:scrollReveal={{ delay: 200 }}>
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

.contact {
	padding: 100px 5%;
	background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
	position: relative;
}

.contact::before {
	content: '';
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff6b35' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
	pointer-events: none;
}

.contact h2 {
	text-align: center;
	font-family: 'Playfair Display', serif;
	font-size: 2.8rem;
	margin-bottom: 3rem;
	color: #ffffff;
	font-weight: 700;
	position: relative;
	z-index: 1;
}

.map-container {
	max-width: 1200px;
	margin: 3rem auto 0;
	border-radius: 20px;
	overflow: hidden;
	box-shadow: 0 10px 40px rgba(0,0,0,0.5);
	position: relative;
	z-index: 1;
	border: 2px solid rgba(255, 107, 53, 0.3);
}
</style>
