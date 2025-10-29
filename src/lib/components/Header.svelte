<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import SearchBar from './SearchBar.svelte';
	import { isAuthenticated } from '$lib/stores/auth-api';

	let isAdmin = $state(false);

	$effect(() => {
		const unsubscribe = isAuthenticated.subscribe(value => {
			isAdmin = value;
		});
		return unsubscribe;
	});

	function scrollToSection(e: MouseEvent, sectionId: string) {
		e.preventDefault();

		// Si on est sur la page d'accueil, scroll direct
		if (window.location.pathname === '/') {
			const element = document.getElementById(sectionId);
			if (element) {
				const headerHeight = 73;
				const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight - 30;
				window.scrollTo({
					top: targetPosition,
					behavior: 'smooth'
				});
			}
		} else {
			// Sinon, rediriger vers la page d'accueil avec l'ancre
			window.location.href = '/#' + sectionId;
		}
	}

	// Scroll au chargement si l'URL contient une ancre
	onMount(() => {
		const hash = window.location.hash;
		if (hash) {
			setTimeout(() => {
				const element = document.getElementById(hash.substring(1));
				if (element) {
					const headerHeight = 73;
					const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight - 30;
					window.scrollTo({
						top: targetPosition,
						behavior: 'smooth'
					});
				}
			}, 100);
		}
	});
</script>

<header>
	<nav>
		<a href="/" class="logo">
			<img src="/logo.png" alt="Créa'Pain">
		</a>
		<ul class="nav-links">
			<li><a href="/">Accueil</a></li>
			<li><a href="/produits">Nos Produits</a></li>
			<li><a href="/#about" onclick={(e) => scrollToSection(e, 'about')}>À Propos</a></li>
			<li><a href="/#contact" onclick={(e) => scrollToSection(e, 'contact')}>Contact</a></li>
			{#if isAdmin}
				<li><a href="/admin/dashboard" class="admin-link">Admin</a></li>
			{/if}
		</ul>
		<SearchBar />
	</nav>
</header>

<style>
header {
	background: #000000;
	backdrop-filter: blur(20px);
	box-shadow: 0 1px 0 rgba(255, 107, 53, 0.1);
	position: fixed;
	width: 100%;
	top: 0;
	z-index: 1000;
}

nav {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 1.5rem 5%;
	max-width: 1400px;
	margin: 0 auto;
}

.logo {
	display: flex;
	align-items: center;
	text-decoration: none;
	transition: opacity 0.3s ease;
}

.logo:hover {
	opacity: 0.9;
}

.logo img {
	height: 50px;
	width: auto;
	object-fit: contain;
}

.nav-links {
	display: flex;
	list-style: none;
	gap: 3rem;
}

.nav-links a {
	text-decoration: none;
	color: rgba(255, 255, 255, 0.85);
	font-weight: 500;
	font-size: 0.95rem;
	transition: color 0.3s;
	letter-spacing: 0.3px;
}

.nav-links a:hover {
	color: #ff6b35;
}

.admin-link {
	color: #ff6b35 !important;
	font-weight: 600 !important;
}

.admin-link:hover {
	color: #e55a25 !important;
}

@media (max-width: 1024px) {
	.nav-links {
		gap: 2rem;
	}

	.nav-links a {
		font-size: 0.9rem;
	}
}

@media (max-width: 768px) {
	nav {
		padding: 1rem 5%;
	}

	.logo img {
		height: 40px;
	}

	.nav-links {
		display: none;
	}
}
</style>
