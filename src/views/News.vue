<template>
  <div class="news">
    <section class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1>Actualités & Actions</h1>
          <p class="hero-subtitle">
            Suivez les dernières nouvelles de notre campagne, nos réalisations et notre engagement
            quotidien pour la communauté étudiante.
          </p>
        </div>
      </div>
    </section>

    <section class="news-section">
      <div class="container">
        <div class="section-header">
          <h2>Dernières Actualités</h2>
          <p class="section-subtitle">
            Découvrez nos actions concrètes et l'avancement de nos projets.
          </p>
        </div>

        <div class="news-grid">
          <article
            class="news-card"
            v-for="article in displayedArticles"
            :key="article.id"
            @click="openArticle(article)"
          >
            <div
              class="card-image"
              :style="{
                backgroundColor: article.image || article.video ? 'transparent' : article.color,
              }"
            >
              <video v-if="article.video" class="card-video" autoplay muted loop>
                <source :src="article.video" type="video/mp4" />
              </video>
              <img
                v-else-if="article.image"
                :src="article.image"
                :alt="article.title"
                class="article-image-thumb"
              />
              <i v-else :class="article.icon"></i>
            </div>
            <div class="card-content">
              <div class="article-header">
                <div class="article-category" :style="{ backgroundColor: article.color }">
                  {{ article.category }}
                </div>
                <div class="article-date">{{ formatDate(article.date) }}</div>
              </div>
              <h3 class="article-title">{{ article.title }}</h3>
              <p class="article-excerpt">{{ article.excerpt }}</p>
            </div>
            <div class="card-footer">
              <button class="read-more">Lire l'article <i class="fas fa-arrow-right"></i></button>
            </div>
          </article>
        </div>

        <div class="load-more" v-if="hasMoreArticles">
          <button class="btn btn-primary" @click="loadMore">
            <i class="fas fa-plus"></i>
            Voir plus d'actualités
          </button>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter-section">
      <div class="container">
        <div class="newsletter-content">
          <div class="newsletter-text">
            <h2>Restez Informé</h2>
            <p>
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités de notre
              campagne directement dans votre boîte mail.
            </p>
          </div>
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

    <!-- Modal d'article -->
    <div v-if="selectedArticle" class="modal-overlay" @click="closeArticle">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeArticle">
          <i class="fas fa-times"></i>
        </button>
        <article class="full-article">
          <div class="article-header">
            <div class="article-category" :style="{ backgroundColor: selectedArticle.color }">
              {{ selectedArticle.category }}
            </div>
            <h1>{{ selectedArticle.title }}</h1>
            <div class="article-meta-details">
              <div class="meta-item">
                <span>{{ formatDate(selectedArticle.date) }}</span>
              </div>
            </div>
            <p class="article-lead">{{ selectedArticle.lead }}</p>
          </div>

          <div v-if="selectedArticle.video" class="article-video-large">
            <video controls width="100%" height="auto">
              <source :src="selectedArticle.video" type="video/mp4" />
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </div>
          <div v-else-if="selectedArticle.image" class="article-image-large">
            <img
              :src="selectedArticle.image"
              :alt="selectedArticle.title"
              class="article-image-full"
            />
          </div>
          <div
            v-else
            class="article-image-large"
            :style="{ backgroundColor: selectedArticle.color }"
          >
            <i :class="selectedArticle.icon"></i>
          </div>

          <div class="article-body" v-html="selectedArticle.content"></div>

          <div class="article-tags">
            <span class="tag" v-for="tag in selectedArticle.tags" :key="tag">
              {{ tag }}
            </span>
          </div>

          <div class="article-share">
            <h3>Partager cet article :</h3>
            <div class="share-buttons">
              <button class="share-btn facebook" @click="share('facebook')">
                <i class="fab fa-facebook-f"></i>
                Facebook
              </button>
              <button class="share-btn whatsapp" @click="share('whatsapp')">
                <i class="fab fa-whatsapp"></i>
                WhatsApp
              </button>
            </div>
          </div>

          <div class="article-navigation">
            <button class="nav-btn prev" @click="navigateArticle(-1)" v-if="hasPreviousArticle">
              <i class="fas fa-arrow-left"></i>
              Article précédent
            </button>
            <button class="nav-btn next" @click="navigateArticle(1)" v-if="hasNextArticle">
              Article suivant
              <i class="fas fa-arrow-right"></i>
            </button>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script>
import bacheImage from '@/assets/bache.jpeg'
import installationImage from '@/assets/installation.jpeg'
import depopoVideo from '@/assets/depopo.mp4'
import equipe from '@/assets/equipe.jpeg'
import bue from '@/assets/BUE.jpeg'
import bcs from '@/assets/BCS.jpeg'
import candidats from '@/assets/candidats.mp4'
import campagne from '@/assets/campagne.mp4'
import eneam from '@/assets/eneam.mp4'

export default {
  name: 'News',
  data() {
    return {
      selectedArticle: null,
      displayedCount: 6,
      email: '',

      articles: [
        {
          id: 1,
          title: 'Installation des bâches ',
          image: installationImage,
          excerpt: "Installation réussie des bâches BUE-BCS à l'entrée de l'université.",
          content: `
            
            
            <p>Nous sommes ravis d'annoncer l'installation officielle des bâches BUE-BCS à l'entrée principale de notre université. Cette initiative vise à renforcer la visibilité de notre campagne "RENAISSANCE" et à sensibiliser davantage les étudiants et le personnel universitaire à nos objectifs et valeurs.</p>
            
            <h4>Détails de l'installation :</h4>
            <ul>
              <li><strong>Emplacement :</strong> Entrée principale de l'université</li>
              <li><strong>Date d'installation :</strong> 31 janvier 2026</li>
              <li><strong>Contenu visuel :</strong> Logo de la campagne, slogans clés et informations de contact</li>
            </ul>
            
            <p>Nous tenons à remercier chaleureusement tous les membres de notre équipe qui ont contribué à la conception, la production et l'installation des bâches. Leur dévouement et leur travail acharné sont essentiels pour faire avancer notre campagne.</p>
            
            <p>Nous invitons tous les étudiants et le personnel universitaire à venir voir les bâches et à s'informer davantage sur notre vision pour une université meilleure et plus inclusive. Ensemble, nous pouvons faire une différence significative.</p>
          `,
          date: '2026-01-31',
          category: 'Baches BUE-BCS',
          icon: 'fas fa-hands-helping',
          color: '#28A745',
        },
        

        {
          id: 2,
          title: 'Equipe BUE',
          image: bue,
          excerpt: "L'équipe du Bureau d'Union d'Entité au complet pour une université meilleure.",
          content: `
            <p>Nous portons une ambition collective : faire de notre université un espace d'excellence, d'opportunités et d'épanouissement. La renaissance que nous proposons est un projet commun, fondé sur l'unité et la confiance mutuelle.</p>`,
          date: '2026-01-31',
          category: 'BUE',
          icon: 'fas fa-users',
          color: '#6F42C1',
        },
        {
          id: 3,
          title: 'Equipe BCS',
          image: bcs,
          excerpt:
            "L'équipe du Bureau du Conseil des Sénateurs au complet pour une université meilleure.",
          content: `
            <p>Nous portons une ambition collective : faire de notre université un espace d'excellence, d'opportunités et d'épanouissement. La renaissance que nous proposons est un projet commun, fondé sur l'unité et la confiance mutuelle.</p>`,
          date: '2026-01-31',
          category: 'BCS',
          icon: 'fas fa-users',
          color: '#6F42C1',
        },
        {
          id: 4,
          title: 'RENAISSANCE',
          video: eneam,
          excerpt: 'Avec RENAISSANCE optez pour une ENEAM qui renaît.',
          content: `
            <p>Dans le cadre de notre campagne électorale pour les élections du Bureau d'Union d'Entité (BUE) et du Bureau du Conseil des Sénateurs (BCS) à l'ENEAM, notre équipe "RENAISSANCE" a entrepris une série de visites dans les différentes salles de cours de l'université. Ces passages ont été l'occasion de rencontrer les étudiants, d'écouter leurs préoccupations et de présenter notre vision pour une université meilleure et plus inclusive.</p>
            `,
          date: '2026-02-02',
          category: 'ENEAM',
          icon: 'fas fa-users',
          color: '#28A745',
        },
        {
          id: 5,
          title: 'Passage dans les salles',
          video: campagne,
          excerpt: 'Les passages dans les salles.',
          content: `
            <p>Dans le cadre de notre campagne électorale pour les élections du Bureau d'Union d'Entité (BUE) et du Bureau du Conseil des Sénateurs (BCS) à l'ENEAM, notre équipe "RENAISSANCE" a entrepris une série de visites dans les différentes salles de cours de l'université. Ces passages ont été l'occasion de rencontrer les étudiants, d'écouter leurs préoccupations et de présenter notre vision pour une université meilleure et plus inclusive.</p>
            `,
          date: '2026-02-02',
          category: 'Campagnes',
          icon: 'fas fa-users',
          color: '#0074D9',
        },
        
        {
          id: 6,
          title: 'Les candidats de Renaissance',
          video: candidats,
          excerpt: 'La présentation des candidats de Renaissance.',
          content: `
            <p>Une vision partagée.
Un engagement réel.
Une action concrète.

RENAISSANCE, une équipe, une force, une ambition pour l’ENEAM, par les étudiants et pour les étudiants

#RENAISSANCE #BUE-BCS #ENEAM</p>
            `,
          date: '2026-01-31',
          category: 'Candidats',
          icon: 'fas fa-users',
          color: '#6F42C1',
        },
        {
          id: 7,
          title: 'Lancement Officiel de Notre Campagne',
          image: bacheImage,
          excerpt: "Cérémonie d'ouverture marquée par une forte mobilisation étudiante.",
          content: `
            <p>Hier après-midi, nous avons officiellement lancé notre campagne "RENAISSANCE" devant une assemblée de plusieurs étudiants déterminés à changer les choses. L'ambiance était à la fois solennelle et enthousiaste, témoignant de l'engagement profond de notre équipe et de nos supporters.</p>
            `,
          date: '2026-01-31',
          category: 'Campagne',
          icon: 'fas fa-flag',
          color: '#0074D9',
        },
        {
          id: 8,
          title: 'Une équipe de choc',
          image: equipe,
          excerpt:
            "Déploiement de nouveaux points d'accès et augmentation de la bande passante pour un meilleur service.",
          content: `
            <p> Notre équipe dynamique et dévouée est le pilier de notre campagne "RENAISSANCE". Composée d'étudiants passionnés et engagés, elle incarne les valeurs de transparence, d'innovation et de service à la communauté étudiante.</p>`,
          date: '2026-01-30',
          category: 'Equipe',
          icon: 'fas fa-users',
          color: '#FD7E14',
        },
        {
          id: 9,
          title: "Arrivée du dépopo à l'Université",
          video: depopoVideo,
          excerpt: "L'entrée en scène du garant et sauveur de la liste RENAISSANCE.",
          content: `
            <p>Mercredi dernier, notre dépositaire s\'est présenté officiellement à l\'université pour lancer la liste RENAISSANCE. Cette visite historique marque le début d\'une nouvelle ère pour notre campagne, avec l\'engagement personnel de notre garant auprès de la communauté étudiante.</p>
            
            <h4>Les points clés de cette arrivée :</h4>
            <ul>
              <li><strong>Présentation officielle :</strong> Notre dépositaire a exposé la vision et les objectifs de la liste RENAISSANCE</li>
              <li><strong>Engagement envers les étudiants :</strong> Promesse d\'écoute et d\'action concrète pour résoudre les problèmes du quotidien</li>
              <li><strong>Mobilisation :</strong> Appel à tous les étudiants à rejoindre ce mouvement de changement</li>
            </ul>
            
            <p>Cette arrivée symbolise le tournant majeur de notre campagne. Notre dépositaire s\'engage à être le porte-parole authentique des aspirations étudiantes et à transformer nos promesses en actions concrètes pour une université meilleure et plus inclusive.</p>
            `,
          date: '2026-01-31',
          category: 'Arrivée',
          icon: 'fas fa-users',
          color: '#6F42C1',
        },
      ],
    }
  },
  computed: {
    displayedArticles() {
      return this.articles.slice(0, this.displayedCount)
    },
    hasMoreArticles() {
      return this.displayedCount < this.articles.length
    },
    currentArticleIndex() {
      if (!this.selectedArticle) return -1
      return this.articles.findIndex((a) => a.id === this.selectedArticle.id)
    },
    hasPreviousArticle() {
      return this.currentArticleIndex > 0
    },
    hasNextArticle() {
      return this.currentArticleIndex < this.articles.length - 1
    },
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    },

    openArticle(article) {
      this.selectedArticle = article
      document.body.style.overflow = 'hidden'
    },

    closeArticle() {
      this.selectedArticle = null
      document.body.style.overflow = 'auto'
    },

    loadMore() {
      this.displayedCount += 3
    },

    navigateArticle(direction) {
      const newIndex = this.currentArticleIndex + direction
      if (newIndex >= 0 && newIndex < this.articles.length) {
        this.selectedArticle = this.articles[newIndex]
      }
    },

    subscribeNewsletter() {
      if (this.email) {
        alert(`Merci pour votre inscription avec l'email : ${this.email}`)
        this.email = ''
      } else {
        alert('Veuillez saisir votre adresse email')
      }
    },

    share(platform) {
      const title = encodeURIComponent(this.selectedArticle.title)
      const url = encodeURIComponent(window.location.href)

      let shareUrl
      switch (platform) {
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`
          break
        case 'whatsapp':
          shareUrl = `https://wa.me/?text=${title}%20${url}`
          break
      }

      window.open(shareUrl, '_blank', 'width=600,height=400')
    },
  },
}
</script>

<style scoped>
.news {
  padding-top: 80px;
}

.btn-success {
  background: #25d366;
  color: var(--white);
}

.cta-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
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
  margin-bottom: 1rem;
  line-height: 1.1;
}

.hero-subtitle {
  font-size: 1.3rem;
  line-height: 1.6;
  opacity: 0.9;
  max-width: 700px;
  margin: 0 auto;
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 700;
}

.section-subtitle {
  font-size: 1.2rem;
  color: var(--text-light);
  max-width: 600px;
  margin: 0 auto;
}

/* News Section */
.news-section {
  padding: 5rem 0;
  background: var(--white);
}

/* News Grid */
.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.news-card {
  background: var(--white);
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid var(--medium-gray);
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.news-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

.card-image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
  color: rgba(255, 255, 255, 0.9);
}

.card-content {
  padding: 1.5rem;
  flex: 1;
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.article-category {
  padding: 0.25rem 1rem;
  border-radius: 50px;
  color: var(--white);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.article-date {
  font-size: 0.85rem;
  color: var(--text-light);
  font-weight: 500;
}

.article-title {
  font-size: 1.3rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  font-weight: 700;
  line-height: 1.3;
}

.article-excerpt {
  color: var(--text-dark);
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.article-meta {
  display: flex;
  gap: 1.5rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-light);
}

.meta-item i {
  font-size: 0.9rem;
}

.card-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--light-gray);
}

.read-more {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: #ffa500;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.read-more:hover {
  color: var(--primary-blue);
  gap: 0.75rem;
}

/* Load More */
.load-more {
  text-align: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 50px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #ffa500;
  color: var(--white);
}

.btn-primary:hover {
  background: var(--primary-blue);
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 116, 217, 0.2);
}

/* Newsletter Section */
.newsletter-section {
  padding: 5rem 0;
  background: #ffa500;
  color: var(--white);
}

.newsletter-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.newsletter-text h2 {
  font-size: 2.2rem;
  margin-bottom: 1rem;
  font-weight: 700;
}

.newsletter-text p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.newsletter-form {
  display: flex;
  gap: 1rem;
  max-width: 500px;
  margin: 0 auto;
}

.newsletter-form input {
  flex: 1;
  padding: 1rem 1.5rem;
  border: 2px solid var(--white);
  border-radius: 50px;
  background: transparent;
  color: var(--white);
  font-size: 1rem;
}

.newsletter-form input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.newsletter-form input:focus {
  outline: none;
  border-color: var(--accent-blue);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 2rem;
  backdrop-filter: blur(5px);
  overflow-y: auto;
}

.modal-content {
  background: var(--white);
  border-radius: 20px;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  width: 100%;
  animation: modalSlideIn 0.3s ease-out;
  margin: auto 0;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: var(--light-gray);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 1.2rem;
  color: var(--text-light);
  cursor: pointer;
  z-index: 2001;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-close:hover {
  background: #ffa500;
  color: var(--white);
  transform: rotate(90deg);
}

.full-article {
  padding: 4rem;
}

.article-header {
  margin-bottom: 2rem;
}

.article-header h1 {
  font-size: 2.5rem;
  color: var(--primary-blue);
  margin: 1.5rem 0;
  line-height: 1.2;
  font-weight: 800;
}

.article-meta-details {
  display: flex;
  gap: 2rem;
  margin: 1.5rem 0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-light);
  font-size: 0.95rem;
}

.article-lead {
  font-size: 1.3rem;
  color: var(--text-light);
  line-height: 1.6;
  font-weight: 500;
}

.article-image-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.card-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.article-image-large {
  height: 300px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  color: rgba(255, 255, 255, 0.9);
  margin: 2rem 0;
  overflow: hidden;
}

.article-image-full {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  border-radius: 15px;
}

.article-video-large {
  margin: 2rem 0;
  border-radius: 15px;
  overflow: hidden;
  background: var(--dark-gray);
  max-width: 100%;
  aspect-ratio: 16 / 9;
}

.article-video-large video {
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 15px;
  object-fit: cover;
}

.article-body {
  line-height: 1.8;
  font-size: 1.1rem;
  color: var(--text-dark);
}

.article-body h4 {
  color: var(--primary-blue);
  margin: 2rem 0 1rem;
  font-size: 1.3rem;
}

.article-body p {
  margin-bottom: 1.5rem;
}

.article-body ul,
.article-body ol {
  margin: 1.5rem 0;
  padding-left: 2rem;
}

.article-body li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 3rem 0;
  padding: 1.5rem 0;
  border-top: 2px solid var(--light-gray);
  border-bottom: 2px solid var(--light-gray);
}

.tag {
  background: var(--light-blue);
  color: #ffa500;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
}

.article-share {
  margin: 3rem 0;
  text-align: center;
}

.article-share h3 {
  color: var(--primary-blue);
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.share-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.share-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 50px;
  color: var(--white);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.share-btn i {
  font-size: 1.1rem;
}

.share-btn.facebook {
  background: #3b5998;
}
.share-btn.whatsapp {
  background: #25d366;
}

.share-btn:hover {
  transform: translateY(-3px);
  opacity: 0.9;
}

.article-navigation {
  display: flex;
  justify-content: space-between;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid var(--light-gray);
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: none;
  border: none;
  color: #ffa500;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
}

.nav-btn:hover {
  background: var(--light-blue);
  gap: 1rem;
}

/* Responsive Design */
@media (max-width: 992px) {
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .news {
    padding-top: 70px;
  }

  .hero-section {
    padding: 100px 0 60px;
  }

  .hero-content h1 {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .news-grid {
    grid-template-columns: 1fr;
  }

  .newsletter-form {
    flex-direction: column;
  }

  .newsletter-form input {
    width: 100%;
  }

  .full-article {
    padding: 2rem 1.5rem;
  }

  .article-header h1 {
    font-size: 2rem;
  }

  .article-meta-details {
    flex-direction: column;
    gap: 0.75rem;
  }

  .article-image-large {
    height: 200px;
    font-size: 3.5rem;
  }

  .article-navigation {
    flex-direction: column;
    gap: 1rem;
  }

  .nav-btn {
    justify-content: center;
  }

  .modal-overlay {
    padding: 1rem;
  }

  .modal-content {
    max-height: 95vh;
    border-radius: 15px;
  }

  .modal-close {
    top: 1rem;
    right: 1rem;
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }
}

@media (max-width: 576px) {
  .container {
    padding: 0 1.5rem;
  }

  .news-section {
    padding: 3rem 0;
  }

  .modal-overlay {
    padding: 0.5rem;
  }

  .modal-content {
    border-radius: 12px;
    max-height: 98vh;
  }

  .full-article {
    padding: 1.5rem 1rem;
  }

  .article-header h1 {
    font-size: 1.6rem;
    margin: 1rem 0;
  }

  .article-body {
    font-size: 1rem;
  }

  .article-body h4 {
    font-size: 1.1rem;
    margin: 1.5rem 0 0.75rem;
  }

  .article-image-large {
    height: 150px;
    font-size: 2.5rem;
    margin: 1rem 0;
  }

  .article-video-large {
    margin: 1rem 0;
  }

  .article-tags {
    margin: 2rem 0;
    padding: 1rem 0;
  }

  .article-share {
    margin: 2rem 0;
  }

  .article-share h3 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
  }

  .share-btn {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }

  .article-navigation {
    gap: 0.75rem;
    margin-top: 2rem;
    padding-top: 1.5rem;
  }

  .nav-btn {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }

  .modal-close {
    top: 0.75rem;
    right: 0.75rem;
    width: 32px;
    height: 32px;
    font-size: 0.9rem;
  }
}
</style>
