<template>
  <div class="program">
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1>Notre Plan d'Action</h1>
          <p class="hero-subtitle">
            Une vision ambitieuse pour transformer notre communauté et préparer l'avenir. Découvrez
            nos engagements concrets pour chaque domaine.
          </p>
        </div>
      </div>
    </section>

    <section class="program-section">
      <div class="container">
        <div class="program-tabs">
          <button
            v-for="category in programCategories"
            :key="category.id"
            :class="['tab-button', { active: activeCategory === category.id }]"
            @click="activeCategory = category.id"
          >
            <i :class="category.icon"></i>
            {{ category.title }}
          </button>
        </div>

        <div class="program-content">
          <div
            v-for="category in programCategories"
            :key="category.id"
            v-show="activeCategory === category.id"
          >
            <div class="category-header">
              <h2 class="category-title">{{ category.title }}</h2>
              <p class="category-description">{{ category.description }}</p>
            </div>

            <div class="measures-grid">
              <div class="measure-card" v-for="measure in category.measures" :key="measure.id">
                <div class="measure-icon">
                  <i :class="measure.icon"></i>
                </div>
                <div class="measure-content">
                  <h3>{{ measure.title }}</h3>
                  <p class="measure-desc">{{ measure.description }}</p>
                  <div class="measure-details" v-if="measure.details">
                    <!-- <h4>Concrètement :</h4> -->
                    <ul>
                      <li v-for="(detail, index) in measure.details" :key="index">
                        <i class="fas fa-check"></i>
                        {{ detail }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>Engagez-vous avec nous</h2>
          <p>
            Notre programme est le fruit d'une réflexion collective. Rejoignez-nous pour participer
            à sa réalisation.
          </p>
          <div class="cta-buttons">
            <a
              href="https://chat.whatsapp.com/C3xiyJEiNKq8KutgZNCw8Z"
              target="_blank"
              class="btn btn-success"
            >
              <i class="fab fa-whatsapp"></i>
              Échanger sur notre programme
            </a>
            <router-link to="/equipe" class="btn btn-secondary">
              <i class="fas fa-users"></i>
              Rencontrer notre équipe
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Program',
  data() {
    return {
      activeCategory: 'academique',
      programCategories: [
        {
          id: 'academique',
          title: 'ACADÉMIQUE',
          icon: 'fas fa-graduation-cap',
          description:
            "Amélioration de la qualité de l'enseignement et promotion de l'excellence académique pour tous les étudiants.",
          measures: [
            {
              id: 1,
              icon: 'fas fa-user-friends',
              title: 'Programme de mentorat',

              details: [
                'Mise en relation, par filière, entre étudiants de différentes années',
                "Encouragement à l'entraide académique et le partage d'expériences",
              ],
            },
            {
              id: 2,
              icon: 'fas fa-award',
              title: 'Système de distinction des meilleurs étudiants',
              details: [
                "Promouvoir l'effort et le travail bien fait",
                "Soirée d'excellence académique",
              ],
            },
            {
              id: 3,
              icon: 'fas fa-book-open',
              title: 'Activités académiques',
              details: [
                'Conférences thématiques',
                'Séminaires de développement des compétences',
                'Concours académiques (art oratoire, génie en herbe, hackathons)',
              ],
            },
          ],
        },
        {
          id: 'gouvernance',
          title: 'GOUVERNANCE',
          icon: 'fas fa-balance-scale',
          description:
            "Transparence, démocratie étudiante et participation active à la vie de l'université.",
          measures: [
            {
              id: 1,
              icon: 'fas fa-university',
              title: 'Governance participative et transparente',
              details: [
                'Implication sans distinction, sans exclusion et sans discrimination',
                'Gestion rigoureuse, ouverte et responsable',
                'Autonomisation des clubs de filière, IS et associations étudiantes',
              ],
            },
            {
              id: 2,
              icon: 'fas fa-comments',
              title: 'Dialogue institutionnel',
              details: [
                "Tenues d'assemblées générales (AG)",
                'Boîte de suggestions pour recueillir les préoccupations des étudiants',
                "Défendre les intérêts des étudiants auprès de l'administration ",
              ],
            },
            {
              id: 3,
              icon: 'fas fa-handshake',
              title: 'Défense des droits',
              details: [
                'Lutte contre le harcèlement',
                'Accompagnement dans les démarches administratives',
              ],
            },
          ],
        },
        {
          id: 'culture-sports',
          title: 'CULTURE ET SPORTS',
          icon: 'fas fa-futbol',
          description:
            "Développement de la vie associative, culturelle et sportive au sein de l'université.",
          measures: [
            {
              id: 1,
              icon: 'fas fa-users',
              title: 'Vie associative et culturelle enrichie',

              details: [
                'Communication moderne et structurée( réseaux sociaux, site web)',
                "Jounrées culturelles, d'intégration, festifs(Gala d'excellence, Miss ENEAM, FESMAC)",
                'Ateliers artistiques (théâtre, musique, danse)',
                "Visite d'entreprises ",
              ],
            },
            {
              id: 2,
              icon: 'fas fa-dumbbell',
              title: 'Sport accessible à tous',
              details: [
                'Dynamisation des tournois inter-filières',
                'Organisation de compétitions inter-Universitaires',
              ],
            },

            {
              id: 3,
              icon: 'fas fa-heartbeat',
              title: 'Bien-être étudiant',
              details: [
                "Lutte pour la mise en place d'un espace de détente",
                'Service de soutien psychologique',
                'Campagne de prévention santé(dépistage, hygiène)',
                'Cours de premiers secours',
                'Projet de facilitation du transport étudiant',
              ],
            },
          ],
        },
        {
          id: 'professionnel',
          title: 'PROFESSIONNEL ET OPPORTUNITÉS',
          icon: 'fas fa-briefcase',
          description:
            "Préparation à l'insertion professionnelle et développement des opportunités de carrière.",
          measures: [
            {
              id: 1,
              icon: 'fas fa-handshake',
              title: 'Partenariats entreprises',

              details: [
                'Organisation de sorties pédagogiques (GDIZ,sèmè City,Port Autonome de Cotonou)',
                "Base de données d'offres de stages et d'emplois",
                'Promouvoir le réseautage',
              ],
            },
            {
              id: 2,
              icon: 'fas fa-user-graduate',
              title: 'Accompagnement carrière',

              details: [
                'Ateliers CV et lettres de motivation professionnels',
                'Facilitation des procédures administratives(lettres de recommendation,etc.)',
                "Simulations d'entretiens avec des professionnels",
                "Organisation de coaching individuel d'orientation",
              ],
            },
          ],
        },
      ],
    }
  },
}
</script>

<style scoped>
.program {
  padding-top: 80px;
}

/* Hero Section */
.hero-section {
  background: #ffa500;
  color: var(--white);
  padding: 120px 0 80px;
  text-align: center;
}

.hero-content h1 {
  font-size: 3.2rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.1;
}

.hero-subtitle {
  font-size: 1.3rem;
  line-height: 1.6;
  opacity: 0.9;
  max-width: 700px;
  margin: 0 auto;
}

/* Program Section */
.program-section {
  padding: 5rem 0;
  background: var(--light-gray);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Tabs */
.program-tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 4rem;
  background: var(--white);
  padding: 1.5rem;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.tab-button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem 1rem;
  background: var(--white);
  border: 2px solid var(--light-blue);
  border-radius: 12px;
  color: var(--primary-blue);
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tab-button i {
  font-size: 1.5rem;
  color: #ff8c00;
  transition: all 0.3s ease;
}

.tab-button:hover {
  background: var(--light-blue);
  border-color: #ff8c00;
  transform: translateY(-3px);
}

.tab-button.active {
  background: #ff8c00;
  border-color: #ff8c00;
  color: var(--white);
}

.tab-button.active i {
  color: var(--white);
}

/* Category Header */
.category-header {
  text-align: center;
  margin-bottom: 4rem;
}

.category-title {
  font-size: 2.5rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 800;
}

.category-description {
  font-size: 1.2rem;
  color: var(--text-light);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

/* Measures Grid */
.measures-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.measure-card {
  background: var(--white);
  border-radius: 15px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--medium-gray);
  transition: all 0.3s ease;
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.measure-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  border-color: #ff8c00;
}

.measure-icon {
  flex-shrink: 0;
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

.measure-content {
  flex: 1;
}

.measure-content h3 {
  font-size: 1.4rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 700;
}

.measure-desc {
  color: var(--text-dark);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 1rem;
}

.measure-details h4 {
  font-size: 1.1rem;
  color: #ff8c00;
  margin-bottom: 1rem;
  font-weight: 600;
}

.measure-details ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.measure-details li {
  padding: 0.5rem 0;
  color: var(--text-dark);
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.95rem;
}

.measure-details li i {
  color: #ff8c00;
  margin-top: 0.25rem;
  font-size: 0.9rem;
}

/* CTA Section */
.cta-section {
  padding: 5rem 0;
  background: var(--white);
  text-align: center;
}

.cta-content h2 {
  font-size: 2.5rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 700;
}

.cta-content p {
  font-size: 1.2rem;
  color: var(--text-light);
  margin-bottom: 2.5rem;
  max-width: 600px;
  margin: 0 auto 2.5rem;
  line-height: 1.6;
}

.cta-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 50px;
  text-decoration: none;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.btn i {
  font-size: 1.1rem;
}

.btn-success {
  background: #25d366;
  color: var(--white);
}

.btn-primary:hover {
  background: var(--primary-blue);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 116, 217, 0.2);
}

.btn-secondary {
  background: transparent;
  color: #ff8c00;
  border-color: #ff8c00;
}

.btn-secondary:hover {
  background: #ff8c00;
  color: var(--white);
  transform: translateY(-3px);
}

/* Responsive Design */
@media (max-width: 992px) {
  .program-tabs {
    grid-template-columns: repeat(2, 1fr);
  }

  .measures-grid {
    grid-template-columns: 1fr;
  }

  .hero-content h1 {
    font-size: 2.8rem;
  }

  .category-title {
    font-size: 2.2rem;
  }
}

@media (max-width: 768px) {
  .program {
    padding-top: 70px;
  }

  .hero-section {
    padding: 100px 0 60px;
  }

  .hero-content h1 {
    font-size: 2.2rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .program-tabs {
    grid-template-columns: 1fr;
  }

  .tab-button {
    flex-direction: row;
    justify-content: center;
    padding: 1.25rem 1rem;
  }

  .measure-card {
    flex-direction: column;
    text-align: center;
    padding: 2rem;
  }

  .measure-icon {
    margin: 0 auto;
  }

  .measure-details li {
    justify-content: center;
  }

  .category-title {
    font-size: 1.8rem;
  }

  .category-description {
    font-size: 1.1rem;
  }

  .cta-content h2 {
    font-size: 2rem;
  }

  .cta-content p {
    font-size: 1.1rem;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }
}

@media (max-width: 576px) {
  .container {
    padding: 0 1.5rem;
  }

  .program-section {
    padding: 3rem 0;
  }

  .measure-card {
    padding: 1.5rem;
  }

  .measure-icon {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }

  .measure-content h3 {
    font-size: 1.2rem;
  }

  .cta-section {
    padding: 3rem 0;
  }
}
</style>
