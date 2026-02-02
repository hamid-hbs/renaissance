<template>
  <footer>
    <div class="container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="logo">
            <img src="@/assets/renaissance-logo.jpeg" alt="Logo" />
            <span><strong>RENAISSANCE</strong></span>
          </div>
          <p>Engagés pour un avenir meilleur, une communauté plus forte.</p>
          <div class="social-links">
            <a
              href="https://wa.me/2290141911418?text=Bonjour%20je%20veux%20plus%20d'informations"
              target="_blank"
            >
              <i class="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>

        <div class="footer-section">
          <h3>Liens Rapides</h3>
          <router-link to="/">Accueil</router-link>
          <router-link to="/equipe">Notre Équipe</router-link>
          <router-link to="/programme">Notre Programme</router-link>
          <router-link to="/actualites">Actualités</router-link>
        </div>

        <div class="footer-section">
          <h3>Contact</h3>
          <p><i class="fas fa-map-marker-alt"></i>COTONOU GBEGAMEY</p>
          <p>
            <a href="tel:+2290141911418"> <i class="fas fa-phone"></i> +229 01 41 91 14 18 </a>
          </p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2025 RENAISSANCE - Tous droits réservés</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
}
</script>

<style scoped>
footer {
  background: var(--primary-blue);
  color: var(--white);
  padding: 60px 0 20px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-section h3 {
  color: var(--secondary-blue);
  margin-bottom: 20px;
  font-size: 1.2rem;
}

.footer-section p,
.footer-section a {
  color: var(--white);
  opacity: 0.8;
  margin-bottom: 10px;
  display: block;
  text-decoration: none;
  transition: var(--transition);
}

.footer-section a:hover {
  opacity: 1;
  color: var(--secondary-blue);
}

.footer-section i {
  margin-right: 10px;
  width: 20px;
}

.social-links {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.social-links a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: var(--transition);
}

.social-links a:hover {
  background: var(--secondary-blue);
  transform: translateY(-3px);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 15px;
}

.logo img {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--orange);
  background: white;
  padding: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.logo strong {
  color: var(--secondary-blue);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.legal-links {
  display: flex;
  gap: 20px;
}

.legal-links a {
  color: var(--white);
  opacity: 0.8;
  text-decoration: none;
  transition: var(--transition);
}

.legal-links a:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
