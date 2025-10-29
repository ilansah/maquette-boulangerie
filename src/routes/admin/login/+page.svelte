<script lang="ts">
	import { goto } from '$app/navigation';
	import { isAuthenticated } from '$lib/stores/auth-api';

	let username = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleLogin(e: Event) {
		e.preventDefault();
		error = '';
		loading = true;

		const result = await isAuthenticated.login(username, password);

		loading = false;

		if (result.success) {
			goto('/admin/dashboard');
		} else {
			error = result.error || 'Identifiants incorrects';
			password = '';
		}
	}
</script>

<div class="login-container">
	<div class="login-card">
		<h1>Administration</h1>
		<p class="subtitle">Connexion à l'espace admin</p>

		<form onsubmit={handleLogin}>
			<div class="form-group">
				<label for="username">Nom d'utilisateur</label>
				<input
					type="text"
					id="username"
					bind:value={username}
					required
					autocomplete="username"
				>
			</div>

			<div class="form-group">
				<label for="password">Mot de passe</label>
				<input
					type="password"
					id="password"
					bind:value={password}
					required
					autocomplete="current-password"
				>
			</div>

			{#if error}
				<p class="error">{error}</p>
			{/if}

			<button type="submit" class="login-btn" disabled={loading}>
				{loading ? 'Connexion...' : 'Se connecter'}
			</button>
		</form>

		<a href="/" class="back-link">← Retour au site</a>
	</div>
</div>

<style>
.login-container {
	min-height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(135deg, #1a1a1a 0%, #2c2c2c 100%);
	padding: 2rem;
}

.login-card {
	background: white;
	padding: 3rem;
	border-radius: 20px;
	box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
	width: 100%;
	max-width: 400px;
}

h1 {
	font-family: 'Playfair Display', serif;
	font-size: 2.5rem;
	color: #1a1a1a;
	margin-bottom: 0.5rem;
	text-align: center;
}

.subtitle {
	text-align: center;
	color: #666;
	margin-bottom: 2rem;
}

.form-group {
	margin-bottom: 1.5rem;
}

label {
	display: block;
	margin-bottom: 0.5rem;
	color: #1a1a1a;
	font-weight: 600;
	font-size: 0.9rem;
}

input {
	width: 100%;
	padding: 0.75rem;
	border: 2px solid #e0e0e0;
	border-radius: 8px;
	font-size: 1rem;
	transition: border-color 0.3s;
}

input:focus {
	outline: none;
	border-color: #ff6b35;
}

.login-btn {
	width: 100%;
	padding: 1rem;
	background: #ff6b35;
	color: white;
	border: none;
	border-radius: 8px;
	font-size: 1rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s;
	margin-top: 1rem;
}

.login-btn:hover {
	background: #e55a25;
	transform: translateY(-2px);
	box-shadow: 0 8px 20px rgba(255, 107, 53, 0.4);
}

.error {
	color: #d32f2f;
	background: #ffebee;
	padding: 0.75rem;
	border-radius: 8px;
	margin-bottom: 1rem;
	text-align: center;
	font-size: 0.9rem;
}

.back-link {
	display: block;
	text-align: center;
	margin-top: 1.5rem;
	color: #666;
	text-decoration: none;
	font-size: 0.9rem;
	transition: color 0.3s;
}

.back-link:hover {
	color: #ff6b35;
}
</style>
