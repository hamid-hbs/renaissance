<template>
  <a :href="whatsappLink" class="whatsapp-float" target="_blank">
    <i class="fab fa-whatsapp"></i>
  </a>
</template>

<script>
export default {
  name: 'WhatsAppFloat',
  computed: {
    whatsappLink() {
      const phone = '41911418' // Remplacez par votre numéro
      const message = encodeURIComponent("Bonjour ! Je souhaite obtenir plus d'informations sur votre programme électoral.")
      return `https://wa.me/${phone}?text=${message}`
    }
  }
}
</script>

<style scoped>
.whatsapp-float {
  position: fixed;
  bottom: 25px;
  right: 25px;
  background: #25D366;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.3);
  z-index: 1000;
  transition: var(--transition);
  text-decoration: none;
}

.whatsapp-float:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 25px rgba(0,0,0,0.4);
}

@media (max-width: 768px) {
  .whatsapp-float {
    width: 50px;
    height: 50px;
    font-size: 20px;
    bottom: 20px;
    right: 20px;
  }
}
</style>