<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { isAuthenticated } from '$lib/stores/auth-api';
	import { products, type Product } from '$lib/stores/products-api';

	let productList = $state<Product[]>([]);
	let showModal = $state(false);
	let editingProduct = $state<Product | null>(null);
	let formData = $state({
		name: '',
		category: 'pains' as 'pains' | 'viennoiseries' | 'patisseries' | 'sandwichs',
		price: 0,
		image: ''
	});
	let imageFile = $state<File | null>(null);
	let imagePreview = $state<string>('');
	let showPasswordModal = $state(false);
	let passwordForm = $state({
		currentPassword: '',
		newPassword: '',
		confirmPassword: ''
	});
	let passwordError = $state('');

	// Rediriger si non authentifié
	onMount(() => {
		const unsubscribe = isAuthenticated.subscribe(value => {
			if (!value) {
				goto('/admin/login');
			}
		});

		const unsubscribeProducts = products.subscribe(value => {
			productList = value;
		});

		return () => {
			unsubscribe();
			unsubscribeProducts();
		};
	});

	async function handleLogout() {
		await isAuthenticated.logout();
		goto('/admin/login');
	}

	function openAddModal() {
		editingProduct = null;
		formData = {
			name: '',
			category: 'pains',
			price: 0,
			image: ''
		};
		imageFile = null;
		imagePreview = '';
		showModal = true;
	}

	function openEditModal(product: Product) {
		editingProduct = product;
		formData = {
			name: product.name,
			category: product.category,
			price: product.price,
			image: product.image
		};
		imageFile = null;
		imagePreview = product.image;
		showModal = true;
	}

	function closeModal() {
		showModal = false;
		editingProduct = null;
		imageFile = null;
		imagePreview = '';
	}

	function handleImageChange(e: Event) {
		const input = e.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			imageFile = input.files[0];
			const reader = new FileReader();
			reader.onload = (e) => {
				imagePreview = e.target?.result as string;
			};
			reader.readAsDataURL(imageFile);
		}
	}

	async function handleSubmit(e: Event) {
		e.preventDefault();

		// Si une image a été uploadée, utiliser la preview (base64)
		const finalFormData = {
			...formData,
			image: imagePreview || formData.image
		};

		let result;
		if (editingProduct) {
			result = await products.update(editingProduct.id, finalFormData);
		} else {
			result = await products.add(finalFormData);
		}

		if (result.success) {
			closeModal();
		} else {
			alert(result.error || 'Une erreur est survenue');
		}
	}

	async function handleDelete(id: string) {
		if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
			const result = await products.delete(id);
			if (!result.success) {
				alert(result.error || 'Erreur lors de la suppression');
			}
		}
	}

	function openPasswordModal() {
		showPasswordModal = true;
		passwordForm = {
			currentPassword: '',
			newPassword: '',
			confirmPassword: ''
		};
		passwordError = '';
	}

	function closePasswordModal() {
		showPasswordModal = false;
		passwordError = '';
	}

	async function handlePasswordChange(e: Event) {
		e.preventDefault();
		passwordError = '';

		if (passwordForm.newPassword !== passwordForm.confirmPassword) {
			passwordError = 'Les mots de passe ne correspondent pas';
			return;
		}

		if (passwordForm.newPassword.length < 6) {
			passwordError = 'Le mot de passe doit contenir au moins 6 caractères';
			return;
		}

		const result = await isAuthenticated.changePassword(
			passwordForm.currentPassword,
			passwordForm.newPassword
		);

		if (result.success) {
			alert('Mot de passe modifié avec succès');
			closePasswordModal();
		} else {
			passwordError = result.error || 'Mot de passe actuel incorrect';
		}
	}

	const categoryLabels = {
		pains: 'Pains',
		viennoiseries: 'Viennoiseries',
		patisseries: 'Pâtisseries',
		sandwichs: 'Sandwichs'
	};
</script>

<div class="dashboard">
	<header class="dashboard-header">
		<div class="header-content">
			<h1>Gestion des Produits</h1>
			<div class="header-actions">
				<a href="/" class="btn-secondary">Voir le site</a>
				<button onclick={openPasswordModal} class="btn-password">Changer mot de passe</button>
				<button onclick={handleLogout} class="btn-logout">Déconnexion</button>
			</div>
		</div>
	</header>

	<div class="dashboard-content">
		<div class="actions-bar">
			<button onclick={openAddModal} class="btn-add">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<line x1="12" y1="5" x2="12" y2="19"></line>
					<line x1="5" y1="12" x2="19" y2="12"></line>
				</svg>
				Ajouter un produit
			</button>
			<p class="products-count">{productList.length} produits</p>
		</div>

		<div class="products-grid">
			{#each productList as product (product.id)}
				<div class="product-card">
					<img src={product.image} alt={product.name}>
					<div class="product-info">
						<h3>{product.name}</h3>
						<p class="category">{categoryLabels[product.category]}</p>
						<p class="price">{product.price.toFixed(2)} €</p>
					</div>
					<div class="product-actions">
						<button onclick={() => openEditModal(product)} class="btn-edit">
							Modifier
						</button>
						<button onclick={() => handleDelete(product.id)} class="btn-delete">
							Supprimer
						</button>
					</div>
				</div>
			{/each}
		</div>
	</div>
</div>

{#if showModal}
	<div class="modal-overlay" onclick={closeModal} role="button" tabindex="0" onkeydown={(e) => e.key === 'Escape' && closeModal()}>
		<div class="modal" onclick={(e) => e.stopPropagation()} role="dialog" tabindex="-1" onkeydown={(e) => e.stopPropagation()}>
			<div class="modal-header">
				<h2>{editingProduct ? 'Modifier le produit' : 'Ajouter un produit'}</h2>
				<button class="close-btn" onclick={closeModal}>×</button>
			</div>

			<form onsubmit={handleSubmit}>
				<div class="form-group">
					<label for="name">Nom du produit</label>
					<input
						type="text"
						id="name"
						bind:value={formData.name}
						required
					>
				</div>

				<div class="form-group">
					<label for="category">Catégorie</label>
					<select id="category" bind:value={formData.category} required>
						<option value="pains">Pains</option>
						<option value="viennoiseries">Viennoiseries</option>
						<option value="patisseries">Pâtisseries</option>
						<option value="sandwichs">Sandwichs</option>
					</select>
				</div>

				<div class="form-group">
					<label for="price">Prix (€)</label>
					<input
						type="number"
						id="price"
						bind:value={formData.price}
						step="0.01"
						min="0"
						required
					>
				</div>

				<div class="form-group">
					<label for="image">Image du produit</label>
					<div class="image-upload">
						<input
							type="file"
							id="imageFile"
							accept="image/*"
							onchange={handleImageChange}
							class="file-input"
						>
						<label for="imageFile" class="file-label">
							<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
								<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
								<circle cx="8.5" cy="8.5" r="1.5"></circle>
								<polyline points="21 15 16 10 5 21"></polyline>
							</svg>
							Choisir une image
						</label>
						{#if imagePreview}
							<div class="image-preview">
								<img src={imagePreview} alt="Aperçu">
								<button type="button" onclick={() => { imagePreview = ''; imageFile = null; }} class="remove-preview">×</button>
							</div>
						{/if}
					</div>
					<p class="field-hint">Ou entrez une URL d'image</p>
					<input
						type="url"
						id="image"
						bind:value={formData.image}
						placeholder="https://exemple.com/image.jpg"
						class="url-input"
					>
				</div>

				<div class="modal-actions">
					<button type="button" onclick={closeModal} class="btn-cancel">Annuler</button>
					<button type="submit" class="btn-submit">
						{editingProduct ? 'Modifier' : 'Ajouter'}
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}

{#if showPasswordModal}
	<div class="modal-overlay" onclick={closePasswordModal} role="button" tabindex="0" onkeydown={(e) => e.key === 'Escape' && closePasswordModal()}>
		<div class="modal" onclick={(e) => e.stopPropagation()} role="dialog" tabindex="-1" onkeydown={(e) => e.stopPropagation()}>
			<div class="modal-header">
				<h2>Changer le mot de passe</h2>
				<button class="close-btn" onclick={closePasswordModal}>×</button>
			</div>

			<form onsubmit={handlePasswordChange}>
				<div class="form-group">
					<label for="currentPassword">Mot de passe actuel</label>
					<input
						type="password"
						id="currentPassword"
						bind:value={passwordForm.currentPassword}
						required
						autocomplete="current-password"
					>
				</div>

				<div class="form-group">
					<label for="newPassword">Nouveau mot de passe</label>
					<input
						type="password"
						id="newPassword"
						bind:value={passwordForm.newPassword}
						required
						minlength="6"
						autocomplete="new-password"
					>
					<p class="field-hint">Minimum 6 caractères</p>
				</div>

				<div class="form-group">
					<label for="confirmPassword">Confirmer le nouveau mot de passe</label>
					<input
						type="password"
						id="confirmPassword"
						bind:value={passwordForm.confirmPassword}
						required
						minlength="6"
						autocomplete="new-password"
					>
				</div>

				{#if passwordError}
					<p class="error">{passwordError}</p>
				{/if}

				<div class="modal-actions">
					<button type="button" onclick={closePasswordModal} class="btn-cancel">Annuler</button>
					<button type="submit" class="btn-submit">Modifier</button>
				</div>
			</form>
		</div>
	</div>
{/if}

<style>
.dashboard {
	min-height: 100vh;
	background: #f5f5f5;
}

.dashboard-header {
	background: #1a1a1a;
	color: white;
	padding: 2rem 5%;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-content {
	max-width: 1400px;
	margin: 0 auto;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.dashboard-header h1 {
	font-family: 'Playfair Display', serif;
	font-size: 2rem;
	margin: 0;
}

.header-actions {
	display: flex;
	gap: 1rem;
}

.btn-secondary, .btn-logout, .btn-password {
	padding: 0.75rem 1.5rem;
	border-radius: 8px;
	font-weight: 600;
	text-decoration: none;
	transition: all 0.3s;
	border: none;
	cursor: pointer;
	font-size: 0.9rem;
}

.btn-secondary {
	background: #ff6b35;
	color: white;
	display: inline-block;
}

.btn-secondary:hover {
	background: #e55a25;
}

.btn-password {
	background: transparent;
	color: white;
	border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-password:hover {
	border-color: white;
	background: rgba(255, 255, 255, 0.1);
}

.btn-logout {
	background: transparent;
	color: white;
	border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-logout:hover {
	border-color: white;
}

.dashboard-content {
	max-width: 1400px;
	margin: 0 auto;
	padding: 3rem 5%;
}

.actions-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 2rem;
}

.btn-add {
	background: #ff6b35;
	color: white;
	border: none;
	padding: 1rem 2rem;
	border-radius: 8px;
	font-weight: 600;
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	transition: all 0.3s;
}

.btn-add:hover {
	background: #e55a25;
	transform: translateY(-2px);
	box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
}

.products-count {
	color: #666;
	font-size: 1rem;
}

.products-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
	gap: 2rem;
}

.product-card {
	background: white;
	border-radius: 12px;
	overflow: hidden;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
	transition: transform 0.3s;
}

.product-card:hover {
	transform: translateY(-4px);
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.product-card img {
	width: 100%;
	height: 200px;
	object-fit: cover;
}

.product-info {
	padding: 1.5rem;
}

.product-info h3 {
	font-size: 1.2rem;
	margin-bottom: 0.5rem;
	color: #1a1a1a;
}

.category {
	color: #ff6b35;
	font-size: 0.85rem;
	text-transform: uppercase;
	font-weight: 600;
	letter-spacing: 0.5px;
	margin-bottom: 0.5rem;
}

.price {
	font-size: 1.3rem;
	font-weight: 700;
	color: #1a1a1a;
}

.product-actions {
	display: flex;
	border-top: 1px solid #f0f0f0;
}

.btn-edit, .btn-delete {
	flex: 1;
	padding: 1rem;
	border: none;
	cursor: pointer;
	font-weight: 600;
	transition: all 0.3s;
	background: white;
}

.btn-edit {
	color: #ff6b35;
}

.btn-edit:hover {
	background: #fff5f2;
}

.btn-delete {
	color: #d32f2f;
	border-left: 1px solid #f0f0f0;
}

.btn-delete:hover {
	background: #ffebee;
}

.modal-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: rgba(0, 0, 0, 0.7);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1000;
	padding: 2rem;
}

.modal {
	background: white;
	border-radius: 20px;
	max-width: 500px;
	width: 100%;
	max-height: 90vh;
	overflow-y: auto;
}

.modal-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 2rem 2rem 1rem;
	border-bottom: 1px solid #f0f0f0;
}

.modal-header h2 {
	font-family: 'Playfair Display', serif;
	font-size: 1.8rem;
	color: #1a1a1a;
	margin: 0;
}

.close-btn {
	background: none;
	border: none;
	font-size: 2rem;
	color: #666;
	cursor: pointer;
	width: 40px;
	height: 40px;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	transition: all 0.3s;
}

.close-btn:hover {
	background: #f0f0f0;
	color: #1a1a1a;
}

.modal form {
	padding: 2rem;
}

.form-group {
	margin-bottom: 1.5rem;
}

.form-group label {
	display: block;
	margin-bottom: 0.5rem;
	color: #1a1a1a;
	font-weight: 600;
	font-size: 0.9rem;
}

.form-group input,
.form-group select {
	width: 100%;
	padding: 0.75rem;
	border: 2px solid #e0e0e0;
	border-radius: 8px;
	font-size: 1rem;
	transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus {
	outline: none;
	border-color: #ff6b35;
}

.modal-actions {
	display: flex;
	gap: 1rem;
	margin-top: 2rem;
}

.btn-cancel, .btn-submit {
	flex: 1;
	padding: 1rem;
	border-radius: 8px;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s;
	border: none;
	font-size: 1rem;
}

.btn-cancel {
	background: #f0f0f0;
	color: #666;
}

.btn-cancel:hover {
	background: #e0e0e0;
}

.btn-submit {
	background: #ff6b35;
	color: white;
}

.btn-submit:hover {
	background: #e55a25;
	transform: translateY(-2px);
	box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
}

.image-upload {
	margin-bottom: 1rem;
}

.file-input {
	display: none;
}

.file-label {
	display: flex;
	align-items: center;
	gap: 0.5rem;
	padding: 0.75rem 1.5rem;
	background: #f0f0f0;
	border: 2px dashed #ccc;
	border-radius: 8px;
	cursor: pointer;
	transition: all 0.3s;
	justify-content: center;
	font-weight: 600;
	color: #666;
}

.file-label:hover {
	background: #e0e0e0;
	border-color: #ff6b35;
	color: #ff6b35;
}

.image-preview {
	position: relative;
	margin-top: 1rem;
	border-radius: 8px;
	overflow: hidden;
	border: 2px solid #e0e0e0;
}

.image-preview img {
	width: 100%;
	height: 200px;
	object-fit: cover;
	display: block;
}

.remove-preview {
	position: absolute;
	top: 0.5rem;
	right: 0.5rem;
	background: rgba(0, 0, 0, 0.7);
	color: white;
	border: none;
	width: 30px;
	height: 30px;
	border-radius: 50%;
	font-size: 1.5rem;
	cursor: pointer;
	display: flex;
	align-items: center;
	justify-content: center;
	transition: all 0.3s;
}

.remove-preview:hover {
	background: #d32f2f;
}

.field-hint {
	font-size: 0.85rem;
	color: #666;
	margin: 0.5rem 0;
}

.url-input {
	margin-top: 0.5rem;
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

@media (max-width: 768px) {
	.header-content {
		flex-direction: column;
		gap: 1rem;
		text-align: center;
	}

	.actions-bar {
		flex-direction: column;
		gap: 1rem;
	}

	.products-grid {
		grid-template-columns: 1fr;
	}
}
</style>
