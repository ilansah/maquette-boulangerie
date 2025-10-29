<footer>
    <div class="footer-content">
        <div class="footer-section">
            <h3>Créa'Pain</h3>
            <p>Boulangerie artisanale à Lillers depuis 2019. Pains, viennoiseries et pâtisseries faits maison avec passion.</p>
        </div>

        <div class="footer-section">
            <h3>Horaires</h3>
            <p>Mardi : 05h30 - 20h00</p>
            <p>Mercredi : Fermé</p>
            <p>Jeudi : 05h30 - 20h00</p>
            <p>Vendredi : 05h30 - 20h00</p>
            <p>Samedi : 05h30 - 20h00</p>
            <p>Dimanche : 06h00 - 20h00</p>
            <p>Lundi : 05h30 - 20h00</p>
        </div>

        <div class="footer-section">
            <h3>Contact</h3>
            <p>11 Rue du Maréchal de Lattre de Tassigny</p>
            <p>62190 Lillers</p>
            <p>Tél : 03 21 57 20 73</p>
            <p>Email : contact@creapain.fr</p>
        </div>

        <div class="footer-section">
            <h3>Navigation</h3>
            <a href="/">Accueil</a>
            <a href="/produits">Nos Produits</a>
            <a href="/#about">À Propos</a>
            <a href="/#contact">Contact</a>
        </div>
    </div>

    <div class="footer-bottom">
        <p>&copy; 2025 Créa'Pain - Tous droits réservés</p>
    </div>
</footer>

<style>
footer {
    background: #1a1a1a;
    color: #ffffff;
    margin-top: auto;
}

.footer-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 4rem 5%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 3rem;
}

.footer-section h3 {
    font-family: 'Playfair Display', serif;
    font-size: 1.3rem;
    margin-bottom: 1.5rem;
    color: #ff6b35;
    font-weight: 600;
}

.footer-section p {
    font-size: 0.95rem;
    line-height: 1.8;
    opacity: 0.9;
    margin-bottom: 0.5rem;
}

.footer-section a {
    display: block;
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    font-size: 0.95rem;
    margin-bottom: 0.75rem;
    transition: color 0.3s ease;
}

.footer-section a:hover {
    color: #ff6b35;
}

.footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding: 2rem 5%;
    text-align: center;
}

.footer-bottom p {
    font-size: 0.9rem;
    opacity: 0.7;
    margin: 0;
}

@media (max-width: 768px) {
    .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 3rem 5%;
    }

    .footer-section h3 {
        font-size: 1.1rem;
    }
}
</style>
