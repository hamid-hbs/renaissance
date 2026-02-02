<template>
  <header :class="{ scrolled: isScrolled }">
    <div class="container">
      <div class="logo">
        <img src="@/assets/renaissance-logo.jpeg" alt="Logo" />
        <span><strong>RENAISSANCE</strong></span>
      </div>

      <nav :class="{ active: isMobileMenuOpen }">
        <router-link to="/" @click="closeMobileMenu">Accueil</router-link>
        <router-link to="/equipe" @click="closeMobileMenu">Équipe</router-link>
        <router-link to="/programme" @click="closeMobileMenu">Plan d'Action</router-link>
        <router-link to="/actualites" @click="closeMobileMenu">Actualités</router-link>
      </nav>

      <button class="mobile-menu-btn" @click="toggleMobileMenu">
        <i class="fas fa-bars"></i>
      </button>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header',
  data() {
    return {
      isScrolled: false,
      isMobileMenuOpen: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.isScrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen
    },
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },
  },
}
</script>

<style scoped>
header {
  background: white;
  padding: 1.2rem 0;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  transition: var(--transition);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

header.scrolled {
  padding: 0.8rem 0;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  color: var(--white);
  font-size: 1.5rem;
  font-weight: 600;
  text-decoration: none;
  gap: 0.8rem;
}

.logo img {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--orange);
  background: white;
  padding: 5px;
  transition: var(--transition);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

header.scrolled .logo img {
  width: 55px;
  height: 55px;
}

.logo i {
  margin-right: 10px;
  color: var(--secondary-blue);
  font-size: 1.8rem;
}

.logo strong {
  color: #ffa500;
}

nav {
  display: flex;
  gap: 2rem;
}

nav a {
  color: var(--text-dark);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
  position: relative;
  padding: 5px 0;
}

nav a:after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: var(--secondary-blue);
  transition: var(--transition);
}

nav a:hover,
nav a.router-link-active {
  color: var(--secondary-blue);
}

nav a:hover:after,
nav a.router-link-active:after {
  width: 100%;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text-dark);
  font-size: 1.5rem;
  cursor: pointer;
}

@media (max-width: 768px) {
  nav {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: #ffa500;
    flex-direction: column;
    padding: 1rem;
    display: none;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
  }

  nav a {
    color: white;
  }

  nav a:hover,
  nav a.router-link-active {
    color: white;
  }

  nav a:after {
    background-color: white;
  }

  nav.active {
    display: flex;
  }

  .mobile-menu-btn {
    display: block;
  }
}
</style>
