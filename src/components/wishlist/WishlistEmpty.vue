<template>
  <div class="empty-state">
    <div class="empty-icon">
      <i class="fas fa-heart-broken"></i>
    </div>

    <div class="empty-content">
      <h3>{{ title }}</h3>
      <p>{{ subtitle }}</p>
    </div>

    <div class="empty-suggestions">
      <div class="suggestion-item">
        <i class="fas fa-plus-circle"></i>
        <span>Adicione itens que você deseja comprar</span>
      </div>
      <div class="suggestion-item">
        <i class="fas fa-tags"></i>
        <span>Inclua preços para controlar gastos</span>
      </div>
      <div class="suggestion-item">
        <i class="fas fa-check-circle"></i>
        <span>Marque como comprado quando adquirir</span>
      </div>
    </div>

    <div class="empty-actions">
      <button @click="$emit('add-first-item')" class="btn btn-primary">
        <i class="fas fa-plus"></i>
        Adicionar primeiro item
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "WishlistEmpty",
  props: {
    title: {
      type: String,
      default: "Sua lista está vazia",
    },
    subtitle: {
      type: String,
      default: "Comece adicionando alguns itens aos seus desejos!",
    },
    showSuggestions: {
      type: Boolean,
      default: true,
    },
    showActions: {
      type: Boolean,
      default: true,
    },
  },
  emits: ["add-first-item"],
};
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  max-width: 500px;
  margin: 0 auto;
}

.empty-icon {
  font-size: 4rem;
  color: #ddd;
  margin-bottom: 10px;
  animation: float 3s ease-in-out infinite;
}

.empty-content h3 {
  font-size: 1.5rem;
  color: #555;
  margin-bottom: 10px;
  font-weight: 600;
}

.empty-content p {
  font-size: 1rem;
  color: #777;
  line-height: 1.5;
  margin: 0;
}

.empty-suggestions {
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 350px;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 20px;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 12px;
  border-left: 3px solid #667eea;
  text-align: left;
  transition: all 0.3s ease;
}

.suggestion-item:hover {
  background: rgba(102, 126, 234, 0.1);
  transform: translateX(5px);
}

.suggestion-item i {
  color: #667eea;
  font-size: 1.2rem;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.suggestion-item span {
  color: #555;
  font-size: 0.95rem;
  line-height: 1.4;
}

.empty-actions {
  margin-top: 10px;
}

.btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.btn i {
  font-size: 16px;
}

/* Animação flutuante para o ícone */
@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Animação de entrada */
.empty-state {
  animation: fadeInUp 0.6s ease-out;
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

/* Responsividade */
@media (max-width: 600px) {
  .empty-state {
    padding: 40px 15px;
    gap: 25px;
  }

  .empty-icon {
    font-size: 3rem;
  }

  .empty-content h3 {
    font-size: 1.3rem;
  }

  .empty-content p {
    font-size: 0.95rem;
  }

  .suggestion-item {
    padding: 12px 16px;
    gap: 12px;
  }

  .suggestion-item span {
    font-size: 0.9rem;
  }

  .btn {
    padding: 12px 24px;
    font-size: 15px;
  }
}

/* Variações de tema */
.empty-state.dark {
  color: #ccc;
}

.empty-state.dark .empty-content h3 {
  color: #fff;
}

.empty-state.dark .empty-content p {
  color: #aaa;
}

.empty-state.dark .suggestion-item {
  background: rgba(255, 255, 255, 0.05);
  border-left-color: #667eea;
}

.empty-state.dark .suggestion-item span {
  color: #ddd;
}

/* Estado alternativo com ilustração simples */
.empty-state.illustrated .empty-icon {
  position: relative;
}

.empty-state.illustrated .empty-icon::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: radial-gradient(
    circle,
    rgba(102, 126, 234, 0.1) 0%,
    transparent 70%
  );
  border-radius: 50%;
  z-index: -1;
}
.empty-state i {
  font-size: clamp(2.5rem, 8vw, 4rem);
  margin-bottom: clamp(16px, 4vw, 24px);
  color: #ccc;
}
.empty-state h3 {
  font-size: clamp(1.2rem, 4vw, 1.5rem);
  margin-bottom: clamp(8px, 2vw, 12px);
  color: #555;
}
.empty-state p {
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.5;
}
</style>
