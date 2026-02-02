<template>
  <div class="home">
    <!-- Hero Section avec image de fond -->
    <section class="hero" id="accueil">
      <div class="hero-background">
        <div class="hero-image">
          <video class="hero-video" :src="heroVideo" autoplay muted loop playsinline></video>
        </div>
        <div class="hero-overlay"></div>
      </div>
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-subtitle">BUE-BCS 2025-2026</p>
          <h1 class="hero-title">RENAISSANCE</h1>
        </div>
        <div class="hero-actions">
          <router-link to="/equipe" class="cta-button primary">
            <i class="fas fa-users"></i>
            Notre équipe
          </router-link>
          <router-link to="/programme" class="cta-button secondary">
            <i class="fas fa-scroll"></i>
            Notre programme
          </router-link>
        </div>
      </div>
    </section>

    <!-- About Section Redesigned -->
    <section class="about-section" id="apropos">
      <div class="container">
        <div class="section-intro">
          <span class="section-badge">À PROPOS DE NOUS</span>
          <h2 class="section-title">Le souffle nouveau qui transforme votre université</h2>
          <div class="section-divider">
            <div class="divider-line"></div>
            <div class="divider-icon"><i class="fas fa-star"></i></div>
            <div class="divider-line"></div>
          </div>
          <p class="section-subtitle">
            Né de la passion d'étudiants déterminés, RENAISSANCE incarne la volonté collective de
            bâtir une université d'excellence.
          </p>
        </div>

        <div class="about-content">
          <div class="about-main">
            <div class="mission-card">
              <div class="mission-header">
                <div class="mission-icon-wrapper">
                  <i class="fas fa-bullseye"></i>
                </div>
                <div>
                  <h3>Notre Mission</h3>
                  <p class="mission-subtitle">Redéfinir l'expérience étudiante</p>
                </div>
              </div>
              <p class="mission-description">
                Révolutionner l'expérience universitaire en plaçant les étudiants au cœur de chaque
                décision. Nous sommes la voix qui porte vos aspirations et le moteur du changement
                concret.
              </p>
            </div>

            <div class="stats-container">
              <h4 class="stats-title">Notre Impact en Chiffres</h4>
              <div class="stats-grid">
                <div class="stat-card">
                  <div class="stat-number" data-count="2">2</div>
                  <div class="stat-label">Bureaux Complémentaires</div>
                  <div class="stat-desc">BUE & BCS unis pour vous</div>
                </div>
                <div class="stat-card">
                  <div class="stat-number" data-count="13">13</div>
                  <div class="stat-label">Membres Engagés</div>
                  <div class="stat-desc">Étudiants passionnés</div>
                </div>
                <div class="stat-card">
                  <div class="stat-number" data-count="100">100%</div>
                  <div class="stat-label">Dévouement</div>
                  <div class="stat-desc">Pour les étudiants</div>
                </div>
              </div>
            </div>
          </div>

          <div class="about-features">
            <div class="features-title">Nos Forces</div>
            <div class="features-grid">
              <div class="feature-card" v-for="(feature, index) in features" :key="index">
                <div class="feature-icon" :class="`icon-${index + 1}`">
                  <i :class="feature.icon"></i>
                </div>
                <div class="feature-content">
                  <h4>{{ feature.title }}</h4>
                  <p>{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <div class="section-intro centered">
          <span class="section-badge">NOS VALEURS</span>
          <h2 class="section-title">Les piliers de notre action</h2>
          <p class="section-subtitle">
            Les principes fondamentaux qui guident chaque décision et chaque initiative
          </p>
        </div>

        <div class="values-grid">
          <div class="value-card" v-for="value in values" :key="value.title">
            <div class="value-icon-wrapper">
              <div class="value-icon">
                <i :class="value.icon"></i>
              </div>
            </div>
            <div class="value-content">
              <h3>{{ value.title }}</h3>
              <p>{{ value.description }}</p>
              <ul class="value-points">
                <li v-for="(point, index) in value.points" :key="index">{{ point }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Program Highlights Section -->
    <section class="highlights-section">
      <div class="container">
        <div class="section-intro">
          <span class="section-badge">NOS ENGAGEMENTS</span>
          <h2 class="section-title">Des actions concrètes pour votre quotidien</h2>
          <p class="section-subtitle">
            Un programme ambitieux centré sur vos besoins et vos aspirations
          </p>
        </div>

        <div class="highlights-container">
          <div class="highlight-main">
            <div class="highlight-card featured">
              <div class="highlight-header">
                <div class="highlight-icon">
                  <i class="fas fa-handshake"></i>
                </div>
                <div class="highlight-tag">Priorité #1</div>
              </div>
              <h3>Dialogue Permanent</h3>
              <p>Une communication transparente et régulière avec tous les étudiants</p>
              <ul class="highlight-list">
                <li><i class="fas fa-check-circle"></i> Réunions publiques mensuelles</li>
                <li><i class="fas fa-check-circle"></i> Plateforme de suggestions en ligne</li>
                <li><i class="fas fa-check-circle"></i> Comptes-rendus systématiques</li>
              </ul>
            </div>
          </div>

          <div class="highlights-grid">
            <div class="highlight-card" v-for="highlight in highlights" :key="highlight.title">
              <div class="highlight-icon" :style="{ backgroundColor: highlight.color }">
                <i :class="highlight.icon"></i>
              </div>
              <h4>{{ highlight.title }}</h4>
              <p>{{ highlight.description }}</p>
              <div class="highlight-progress">
                <div class="progress-bar">
                  <div class="progress-fill" :style="{ width: highlight.progress + '%' }"></div>
                </div>
                <span class="progress-text">{{ highlight.progress }}% prioritaire</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="final-cta">
      <div class="container">
        <div class="cta-content">
          <div class="cta-text">
            <h2>Prêt à participer au changement ?</h2>
            <p>
              Rejoignez une communauté dynamique qui façonne l'avenir de l'université. Votre voix
              compte, votre engagement fait la différence.
            </p>
            <div class="cta-stats">
              <div class="cta-stat"><strong>700+</strong> étudiants déjà mobilisés</div>
            </div>
          </div>
          <div class="cta-actions">
            <a
              href="https://chat.whatsapp.com/C3xiyJEiNKq8KutgZNCw8Z"
              target="_blank"
              class="cta-button whatsapp"
            >
              <i class="fab fa-whatsapp"></i>
              Rejoindre le groupe
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      features: [
        {
          icon: 'fas fa-heart',
          title: 'Notre ADN',
          description: "Né de la passion et de la détermination d'étudiants comme vous",
        },
        {
          icon: 'fas fa-rocket',
          title: 'Notre Ambition',
          description: 'Créer des solutions tangibles pour votre avenir professionnel',
        },
        {
          icon: 'fas fa-handshake',
          title: 'Notre Engagement',
          description: 'Transparence totale et actions concrètes avec vous et pour vous',
        },
      ],
      values: [
        {
          icon: 'fas fa-handshake',
          title: 'Transparence',
          description: 'Une communication ouverte sur toutes nos actions',
          points: ['Comptes-rendus détaillés', 'Budget accessible à tous', 'Décisions expliquées'],
        },
        {
          icon: 'fas fa-users',
          title: 'Inclusion',
          description: 'Représenter tous les étudiants sans distinction',
          points: [
            'Écoute de toutes les voix',
            'Activités accessibles',
            'Représentation équitable',
          ],
        },
        {
          icon: 'fas fa-graduation-cap',
          title: 'Excellence',
          description: "Promouvoir l'épanouissement académique et personnel",
          points: ['Ressources pédagogiques', 'Mentorat étudiant', 'Ateliers de développement'],
        },
        {
          icon: 'fas fa-lightbulb',
          title: 'Innovation',
          description: 'Solutions créatives aux défis de la communauté',
          points: [
            'Projets pilotes',
            'Technologie au service des étudiants',
            'Nouvelles approches',
          ],
        },
      ],
      highlights: [
        {
          icon: 'fas fa-users',
          title: 'Vie Étudiante',
          description: 'Une vie associative riche et des événements fédérateurs',
          color: '#0074D9',
          progress: 80,
        },
        {
          icon: 'fas fa-briefcase',
          title: 'Insertion Pro',
          description: "Préparer votre avenir professionnel dès aujourd'hui",
          color: '#2ECC40',
          progress: 90,
        },
        {
          icon: 'fas fa-heart',
          title: 'Bien-Être',
          description: 'Prendre soin de votre santé et équilibre de vie',
          color: '#FF4136',
          progress: 90,
        },
        {
          icon: 'fas fa-book',
          title: 'Pédagogie',
          description: "Améliorer les conditions d'enseignement et d'apprentissage",
          color: '#FF851B',
          progress: 80,
        },
      ],
    }
  },
}
</script>

<style scoped>
/* Variables et Reset */
:root {
  --primary-blue: #001f3f;
  --secondary-blue: #0074d9;
  --accent-blue: #7fdbff;
  --light-blue: #e6f2ff;
  --white: #ffffff;
  --light-gray: #f8f9fa;
  --medium-gray: #e9ecef;
  --dark-gray: #212529;
  --text-dark: #343a40;
  --text-light: #6c757d;
  --success: #2ecc40;
  --warning: #ff851b;
  --error: #ff4136;
}

.home {
  overflow-x: hidden;
}

/* Hero Section Redesigned */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 0 80px;
  color: var(--white);
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.hero-image {
  position: absolute;
  width: 100%;
  height: 100%;
  background: url('@/assets/hero-bg.jpg') center/cover no-repeat;
  animation: zoomIn 20s ease-in-out infinite alternate;
}

@keyframes zoomIn {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.05);
  }
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.4) 100%);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-titles {
  margin-bottom: 2.5rem;
}

.hero-main-title {
  font-size: 4rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1rem;
  letter-spacing: -0.5px;
}

.hero-main-title .highlight {
  color: var(--accent-blue);
  position: relative;
}

.hero-main-title .highlight::after {
  content: '';
  position: absolute;
  bottom: 5px;
  left: 0;
  width: 100%;
  height: 8px;
  background: rgba(127, 219, 255, 0.3);
  z-index: -1;
}

.hero-text {
  margin-bottom: 3rem;
  text-align: center;
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-subtitle {
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #ffa500;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  animation: fadeInUp 1s ease-out 0.2s both;
}

.hero-title {
  font-size: 5.5rem;
  font-weight: 900;
  text-transform: uppercase;
  margin: 0;
  background: linear-gradient(135deg, #ffb84d 0%, #ffa500 50%, #ff8c00 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(255, 165, 0, 0.3);
  letter-spacing: 8px;
  animation:
    fadeInUp 1s ease-out 0.4s both,
    glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
  from {
    filter: drop-shadow(0 0 10px rgba(255, 165, 0, 0.5));
  }
  to {
    filter: drop-shadow(0 0 20px rgba(255, 165, 0, 0.8));
  }
}

.hero-description {
  font-size: 1.25rem;
  line-height: 1.8;
  max-width: 600px;
  margin-bottom: 3rem;
  opacity: 0.95;
}

.slogan {
  font-size: 1.5rem;
  margin-bottom: 3rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.slogan-line {
  font-weight: 500;
}

.slogan-highlight {
  color: var(--accent-blue);
  font-weight: 700;
  font-size: 1.8rem;
}

.hero-actions {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 10px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.cta-button i {
  font-size: 1.2rem;
}

.cta-button.primary {
  background: var(--white);
  color: var(--primary-blue);
}

.cta-button.primary:hover {
  background: transparent;
  color: var(--white);
  border-color: var(--white);
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255, 255, 255, 0.2);
}

.cta-button.secondary {
  background: transparent;
  color: var(--white);
  border-color: var(--white);
}

.cta-button.secondary:hover {
  background: var(--white);
  color: var(--primary-blue);
  transform: translateY(-3px);
}

/* About Section */
.about-section {
  padding: 6rem 0;
  background: var(--white);
}

.section-intro {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 5rem;
}

.section-intro.centered {
  max-width: 600px;
}

.section-badge {
  display: inline-block;
  background: var(--light-blue);
  color: var(--secondary-blue);
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 1.5rem;
  text-transform: uppercase;
}

.section-title {
  font-size: 3rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.section-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 2rem 0;
}

.divider-line {
  width: 60px;
  height: 2px;
  background: var(--secondary-blue);
}

.divider-icon {
  color: var(--secondary-blue);
  font-size: 0.9rem;
}

.section-subtitle {
  font-size: 1.3rem;
  color: var(--text-light);
  line-height: 1.6;
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.about-main {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.mission-card {
  background: var(--light-gray);
  border-radius: 20px;
  padding: 3rem;
  border-left: 5px solid var(--secondary-blue);
}

.mission-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.mission-icon-wrapper {
  width: 70px;
  height: 70px;
  background: #ffa500;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: var(--white);
}

.mission-header h3 {
  font-size: 1.8rem;
  color: var(--primary-blue);
  margin-bottom: 0.5rem;
}

.mission-subtitle {
  color: var(--text-light);
  font-weight: 500;
}

.mission-description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-dark);
}

.stats-container {
  background: var(--white);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.stats-title {
  font-size: 1.4rem;
  color: var(--primary-blue);
  margin-bottom: 2rem;
  text-align: center;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--secondary-blue);
  margin-bottom: 0.5rem;
  line-height: 1;
}

.stat-label {
  font-size: 1rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 0.25rem;
}

.stat-desc {
  font-size: 0.9rem;
  color: var(--text-light);
}

.about-features {
  background: var(--light-blue);
  border-radius: 20px;
  padding: 3rem;
}

.features-title {
  font-size: 1.6rem;
  color: var(--primary-blue);
  margin-bottom: 2rem;
  font-weight: 700;
}

.features-grid {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--white);
  border-radius: 15px;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateX(10px);
}

.feature-icon {
  width: 60px;
  height: 60px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--white);
  flex-shrink: 0;
}

.icon-1 {
  background: linear-gradient(135deg, #ff6b6b, #ff8e53);
}
.icon-2 {
  background: linear-gradient(135deg, #4ecdc4, #44a08d);
}
.icon-3 {
  background: linear-gradient(135deg, #ffd166, #ffb347);
}

.feature-content h4 {
  font-size: 1.2rem;
  color: var(--primary-blue);
  margin-bottom: 0.5rem;
  font-weight: 700;
}

.feature-content p {
  font-size: 0.95rem;
  color: var(--text-light);
  line-height: 1.5;
}

/* Values Section */
.values-section {
  padding: 6rem 0;
  background: var(--light-gray);
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3rem;
}

.value-card {
  background: var(--white);
  border-radius: 20px;
  padding: 3rem;
  display: flex;
  gap: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.value-card:hover {
  transform: translateY(-5px);
}

.value-icon-wrapper {
  flex-shrink: 0;
}

.value-icon {
  width: 80px;
  height: 80px;
  background: #ffa500;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: var(--white);
}

.value-content h3 {
  font-size: 1.6rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 700;
}

.value-content p {
  font-size: 1rem;
  color: var(--text-light);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.value-points {
  list-style: none;
  padding: 0;
  margin: 0;
}

.value-points li {
  padding: 0.5rem 0;
  padding-left: 1.5rem;
  position: relative;
  color: var(--text-dark);
  font-size: 0.95rem;
}

.value-points li:before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--secondary-blue);
  font-size: 1.2rem;
}

/* Highlights Section */
.highlights-section {
  padding: 6rem 0;
  background: var(--white);
}

.highlights-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
}

.highlight-main {
  display: flex;
  flex-direction: column;
}

.highlight-card {
  background: var(--light-gray);
  border-radius: 20px;
  padding: 3rem;
  height: 100%;
}

.highlight-card.featured {
  background: #ffa500;
  color: var(--white);
}

.highlight-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.highlight-icon {
  width: 70px;
  height: 70px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}

.highlight-tag {
  background: var(--accent-blue);
  color: var(--primary-blue);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
}

.highlight-card h3,
.highlight-card h4 {
  font-size: 1.6rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.highlight-card p {
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.highlight-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.highlight-list li {
  padding: 0.75rem 0;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.highlight-list i {
  color: var(--accent-blue);
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.highlight-card:not(.featured) {
  text-align: center;
}

.highlight-card:not(.featured) .highlight-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 1.5rem;
  color: var(--white);
}

.highlight-card:not(.featured) h4 {
  font-size: 1.2rem;
  color: var(--primary-blue);
}

.highlight-progress {
  margin-top: 2rem;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background: var(--medium-gray);
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  background: var(--secondary-blue);
  border-radius: 4px;
  transition: width 1s ease;
}

.progress-text {
  font-size: 0.9rem;
  color: var(--text-light);
}

/* Final CTA */
.final-cta {
  padding: 6rem 0;
  background: #ffa500;
  color: var(--white);
}

.cta-content {
  max-width: 1000px;
  margin: 0 auto;
  text-align: center;
}

.cta-text h2 {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.cta-text p {
  font-size: 1.3rem;
  line-height: 1.6;
  max-width: 700px;
  margin: 0 auto 3rem;
  opacity: 0.9;
}

.cta-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-bottom: 3rem;
}

.cta-stat {
  font-size: 1.1rem;
}

.cta-stat strong {
  font-size: 1.8rem;
  display: block;
  margin-bottom: 0.5rem;
  color: var(--accent-blue);
}

.cta-actions {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-button.whatsapp {
  background: #25d366;
  color: var(--white);
}

.cta-button.whatsapp:hover {
  background: #128c7e;
  transform: translateY(-3px);
}

.cta-button.outline {
  background: transparent;
  color: var(--white);
  border-color: var(--white);
}

.cta-button.outline:hover {
  background: var(--white);
  color: var(--primary-blue);
  transform: translateY(-3px);
}

.blue-text {
  color: #007bff;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .hero-title {
    font-size: 4rem;
    letter-spacing: 6px;
  }

  .hero-main-title {
    font-size: 3.5rem;
  }

  .section-title {
    font-size: 2.5rem;
  }
}

@media (max-width: 992px) {
  .about-content,
  .values-grid,
  .highlights-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .highlights-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 100px 0 60px;
    text-align: center;
  }

  .hero-title {
    font-size: 3rem;
    letter-spacing: 4px;
  }

  .hero-subtitle {
    font-size: 0.8rem;
    letter-spacing: 2px;
  }

  .hero-main-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.1rem;
  }

  .hero-actions {
    justify-content: center;
  }

  .section-title {
    font-size: 2rem;
  }

  .section-subtitle {
    font-size: 1.1rem;
  }

  .mission-card,
  .value-card,
  .highlight-card {
    padding: 2rem;
  }

  .value-card {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }

  .value-icon {
    margin: 0 auto;
  }

  .cta-stats {
    flex-direction: column;
    gap: 2rem;
  }

  .cta-text h2 {
    font-size: 2.2rem;
  }

  .cta-text p {
    font-size: 1.1rem;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2.2rem;
    letter-spacing: 2px;
  }

  .hero-subtitle {
    font-size: 0.7rem;
    letter-spacing: 1.5px;
    margin-bottom: 0.75rem;
  }

  .hero-main-title {
    font-size: 2rem;
  }

  .hero-description {
    font-size: 1rem;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .cta-button {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .highlights-grid {
    grid-template-columns: 1fr;
  }

  .feature-card {
    flex-direction: column;
    text-align: center;
  }

  .feature-icon {
    margin: 0 auto;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }

  .cta-button {
    width: 100%;
    max-width: 300px;
  }
}
</style>
