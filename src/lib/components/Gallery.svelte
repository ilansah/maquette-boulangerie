<script lang="ts">
	import { scrollReveal } from '$lib/actions/scrollReveal';

	const allItems = [
		{ image: 'https://www.jbdelpierreagencement.com/wp-content/uploads/2019/02/Chantier-JB-66.jpg', size: 'large' },
		{ image: 'https://scontent-cdg4-3.xx.fbcdn.net/v/t39.30808-6/538387361_785916130624640_6164549255833759644_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_ohc=DWESiikTC1wQ7kNvwFyyu7b&_nc_oc=AdnQa5QQmSQVZqWcg3ArFo3vgr-qAbMPD9iBr_Nk-AkhE2fzoxe1LWNE6OJYz1LMm14&_nc_zt=23&_nc_ht=scontent-cdg4-3.xx&_nc_gid=WHc_eJsvdbq5Y_59ib5U6A&oh=00_AfebVuqe6nqgdVX6C--NO4BdEbyE30S22CRG3jSFIOsoyw&oe=68F2E53B', size: 'small' },
		{ image: 'https://scontent-cdg4-3.xx.fbcdn.net/v/t39.30808-6/485095153_668260469056874_5281410532551833696_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_ohc=M0GOm3PrdBgQ7kNvwGXxFHl&_nc_oc=AdkSOyo7E3WpvC_lPNnSuuj_MKnRaBPMi-GQUdJPRIH3iZ4pWeUz-zBtyha2UNgdt1Y&_nc_zt=23&_nc_ht=scontent-cdg4-3.xx&_nc_gid=e1nxwmIMCG4JWsWhN1-ulQ&oh=00_AfdBjjBv5H8omT8Y1ByjLFYFDGG1HOQy74yQHEBFjWyayg&oe=68F30AFE', size: 'large' },
		{ image: 'https://scontent-cdg4-2.xx.fbcdn.net/v/t39.30808-6/536467643_785916133957973_3413114747445475072_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_ohc=cqw0l-LuepUQ7kNvwFKHK1J&_nc_oc=AdlirsFxrL3JYiPvcZEHFHFH2bclrqlh7vAkt2I4aUTTeq8El85EZ-qX6k-YjqDSYMc&_nc_zt=23&_nc_ht=scontent-cdg4-2.xx&_nc_gid=tCBxIcS2pSuqvQxqGo7X8w&oh=00_AfdkmVKLKBsD26r2NGyjQ4kZ6hl2tVR3X3d7TDbLSJqzkQ&oe=68F2FD0B', size: 'small' },
		{ image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop', size: 'small' },
		{ image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=800&h=600&fit=crop', size: 'small' },
		{ image: 'https://scontent-cdg4-1.xx.fbcdn.net/v/t39.30808-6/547503088_806687481880838_8465466210551095781_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=7OvGu_i6odYQ7kNvwG6R3Dk&_nc_oc=AdnOpzW_ActMvKF0HaGX3tOsd1RtiDbhQMYdlHInvwV3EvIePayXj9cdSEQbQCyDJJA&_nc_zt=23&_nc_ht=scontent-cdg4-1.xx&_nc_gid=2S_Eklaa3KgvK23MuGmO8Q&oh=00_AffOXdeOKoVTme1kNRL9k1H6SarOl8MVNNdD_12Ioyg2Bw&oe=68F301EF', size: 'small' },
		{ image: 'https://www.62190.fr/wp-content/uploads/2017/10/crea-pain-lillers.jpg', size: 'large' }
	];

	let showAll = $state(false);
	const displayedItems = $derived(showAll ? allItems : allItems.slice(0, 6));
	let selectedImage = $state<string | null>(null);

	function openLightbox(image: string) {
		selectedImage = image;
	}

	function closeLightbox() {
		selectedImage = null;
	}
</script>

<section class="gallery">
	<div class="gallery-header reveal-element" use:scrollReveal>
		<h2>Notre Boulangerie</h2>
		<p class="gallery-subtitle">Un savoir-faire artisanal transmis avec passion</p>
	</div>
	<div class="gallery-grid">
		{#each displayedItems as item, i}
			<div
				class="gallery-item {item.size} reveal-element"
				use:scrollReveal={{ delay: i * 80 }}
				onclick={() => openLightbox(item.image)}
				onkeydown={(e) => e.key === 'Enter' && openLightbox(item.image)}
				role="button"
				tabindex="0"
			>
				<img src={item.image} alt="Créa'Pain Boulangerie">
				<div class="gallery-shine"></div>
			</div>
		{/each}
	</div>

	{#if !showAll}
		<div class="view-more-container">
			<button class="view-more-btn" onclick={() => showAll = true}>
				Voir plus de photos
			</button>
		</div>
	{/if}
</section>

{#if selectedImage}
	<div
		class="lightbox-overlay"
		onclick={closeLightbox}
		onkeydown={(e) => e.key === 'Escape' && closeLightbox()}
		role="button"
		tabindex="0"
		aria-label="Fermer la lightbox"
	>
		<button class="lightbox-close" onclick={closeLightbox} aria-label="Fermer">
			<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<line x1="18" y1="6" x2="6" y2="18"></line>
				<line x1="6" y1="6" x2="18" y2="18"></line>
			</svg>
		</button>
		<div
			class="lightbox-content"
			onclick={(e) => e.stopPropagation()}
			onkeydown={(e) => e.stopPropagation()}
			role="dialog"
			aria-label="Image agrandie"
		>
			<img src={selectedImage} alt="Créa'Pain Boulangerie" class="lightbox-image">
		</div>
	</div>
{/if}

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

.gallery {
	padding: 100px 5%;
	background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
	border-top: 1px solid #e5e5e5;
}

.gallery-header {
	text-align: center;
	margin-bottom: 4rem;
}

.gallery h2 {
	font-family: 'Playfair Display', serif;
	font-size: 2.8rem;
	color: #1a1a1a;
	font-weight: 700;
	margin-bottom: 1rem;
	letter-spacing: -0.5px;
}

.gallery-subtitle {
	font-family: 'Inter', sans-serif;
	font-size: 1.1rem;
	color: #666;
	font-weight: 400;
	margin: 0;
}

.gallery-grid {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 1rem;
	max-width: 1400px;
	margin: 0 auto;
	grid-auto-flow: dense;
}

.gallery-item {
	position: relative;
	overflow: hidden;
	border-radius: 8px;
	background: #f5f5f5;
	aspect-ratio: 4/3;
	box-shadow: 0 2px 10px rgba(0,0,0,0.05);
	transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	cursor: pointer;
}

.gallery-item.large {
	grid-column: span 2;
	grid-row: span 2;
}

.gallery-item.medium {
	grid-column: span 2;
	grid-row: span 1;
}

.gallery-item.small {
	grid-column: span 1;
	grid-row: span 1;
}

.gallery-item:hover {
	transform: translateY(-5px);
	box-shadow: 0 10px 30px rgba(0,0,0,0.12);
}

.gallery-item img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.gallery-item:hover img {
	transform: scale(1.08);
}

.gallery-shine {
	position: absolute;
	top: 0;
	left: -100%;
	width: 50%;
	height: 100%;
	background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
	transition: left 0.6s;
	pointer-events: none;
}

.gallery-item:hover .gallery-shine {
	left: 100%;
}

@media (max-width: 1024px) {
	.gallery-grid {
		grid-template-columns: repeat(3, 1fr);
	}

	.gallery-item.large {
		grid-column: span 2;
		grid-row: span 2;
	}

	.gallery-item.medium {
		grid-column: span 1;
		grid-row: span 1;
	}
}

@media (max-width: 768px) {
	.gallery {
		padding: 60px 5%;
	}

	.gallery h2 {
		font-size: 2rem;
	}

	.gallery-subtitle {
		font-size: 1rem;
	}

	.gallery-grid {
		grid-template-columns: repeat(2, 1fr);
		gap: 0.75rem;
	}

	.gallery-item.large,
	.gallery-item.medium,
	.gallery-item.small {
		grid-column: span 1;
		grid-row: span 1;
	}
}

@media (max-width: 480px) {
	.gallery-grid {
		grid-template-columns: 1fr;
	}
}

.view-more-container {
	text-align: center;
	margin-top: 3rem;
}

.view-more-btn {
	background: #000000;
	color: #ffffff;
	font-family: 'Inter', sans-serif;
	font-size: 15px;
	font-weight: 500;
	padding: 14px 40px;
	border: 2px solid #000000;
	border-radius: 4px;
	cursor: pointer;
	transition: all 0.3s ease;
}

.view-more-btn:hover {
	background: #ffffff;
	color: #000000;
	transform: translateY(-2px);
	box-shadow: 0 4px 15px rgba(0,0,0,0.15);
}

.lightbox-overlay {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: rgba(0, 0, 0, 0.9);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 9999;
	padding: 2rem;
	animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
}

.lightbox-close {
	position: absolute;
	top: 2rem;
	right: 2rem;
	background: rgba(255, 255, 255, 0.1);
	border: 2px solid rgba(255, 255, 255, 0.3);
	color: #ffffff;
	width: 48px;
	height: 48px;
	border-radius: 50%;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s ease;
	z-index: 10001;
}

.lightbox-close:hover {
	background: rgba(255, 255, 255, 0.2);
	border-color: rgba(255, 255, 255, 0.5);
	transform: rotate(90deg);
}

.lightbox-content {
	max-width: 80%;
	max-height: 80vh;
	display: flex;
	align-items: center;
	justify-content: center;
	animation: zoomIn 0.3s ease;
}

@keyframes zoomIn {
	from {
		transform: scale(0.8);
		opacity: 0;
	}
	to {
		transform: scale(1);
		opacity: 1;
	}
}

.lightbox-image {
	max-width: 100%;
	max-height: 80vh;
	object-fit: contain;
	border-radius: 8px;
	box-shadow: 0 10px 50px rgba(0, 0, 0, 0.5);
}

@media (max-width: 768px) {
	.lightbox-content {
		max-width: 90%;
		max-height: 70vh;
	}

	.lightbox-image {
		max-height: 70vh;
	}

	.lightbox-close {
		top: 1rem;
		right: 1rem;
		width: 40px;
		height: 40px;
	}

	.lightbox-close svg {
		width: 24px;
		height: 24px;
	}
}
</style>
