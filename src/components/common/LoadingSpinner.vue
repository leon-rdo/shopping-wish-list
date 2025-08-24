<template>
  <div class="loading-container" :class="{ overlay: overlay }">
    <div class="loading-content">
      <div class="spinner" :class="size"></div>
      <p v-if="message" class="loading-message">{{ message }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoadingSpinner",
  props: {
    message: {
      type: String,
      default: "Carregando...",
    },
    size: {
      type: String,
      default: "medium",
      validator: (value) => ["small", "medium", "large"].includes(value),
    },
    overlay: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style scoped>
.loading-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.loading-container.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  padding: 0;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.spinner {
  border: 4px solid rgba(102, 126, 234, 0.2);
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Tamanhos do spinner */
.spinner.small {
  width: 24px;
  height: 24px;
  border-width: 3px;
}

.spinner.medium {
  width: 40px;
  height: 40px;
  border-width: 4px;
}

.spinner.large {
  width: 56px;
  height: 56px;
  border-width: 5px;
}

.loading-message {
  color: #666;
  font-size: 16px;
  font-weight: 500;
  text-align: center;
  margin: 0;
  line-height: 1.4;
}

/* Para overlay, ajustar cor da mensagem */
.loading-container.overlay .loading-message {
  color: white;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}

.loading-container.overlay .spinner {
  border: 4px solid rgba(255, 255, 255, 0.2);
  border-top: 4px solid white;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Animação de entrada suave */
.loading-container {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Spinner com efeito pulsante (variação) */
.spinner.pulse {
  animation: spin 1s linear infinite, pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

/* Responsividade */
@media (max-width: 600px) {
  .loading-container {
    padding: 40px 20px;
  }

  .loading-content {
    gap: 15px;
  }

  .loading-message {
    font-size: 14px;
  }

  .spinner.large {
    width: 48px;
    height: 48px;
    border-width: 4px;
  }
}

/* Tema escuro */
@media (prefers-color-scheme: dark) {
  .loading-message {
    color: #ccc;
  }
}
</style>

<style scoped>
.initial-loading {
  position: fixed;
  inset: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  color: white;
  font-size: clamp(1rem, 3vw, 1.125rem);
  padding: 20px;
  text-align: center;
}
.initial-loading .spinner {
  width: clamp(32px, 8vw, 48px);
  height: clamp(32px, 8vw, 48px);
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}
/* Oculta quando Vue monta */
#app:not(:empty) + .initial-loading {
  display: none;
}
</style>
