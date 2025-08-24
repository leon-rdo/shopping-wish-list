<template>
  <div class="error-message" :class="{ dismissible: dismissible }">
    <div class="error-content">
      <i class="fas fa-exclamation-triangle"></i>
      <span>{{ message }}</span>
    </div>
    <button
      v-if="dismissible"
      @click="$emit('close')"
      class="close-btn"
      aria-label="Fechar mensagem"
    >
      <i class="fas fa-times"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "ErrorMessage",
  props: {
    message: {
      type: String,
      required: true,
    },
    dismissible: {
      type: Boolean,
      default: true,
    },
    autoHide: {
      type: Number,
      default: 0, // 0 = não esconde automaticamente
    },
  },
  emits: ["close"],
  mounted() {
    if (this.autoHide > 0) {
      setTimeout(() => {
        this.$emit("close");
      }, this.autoHide);
    }
  },
};
</script>

<style scoped>
.error-message {
  background: linear-gradient(135deg, #ffe6e6 0%, #ffd6d6 100%);
  color: #d63031;
  padding: 16px 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  border-left: 4px solid #d63031;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 4px 12px rgba(214, 48, 49, 0.15);
  animation: slideIn 0.3s ease-out;
}

.error-content {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.error-content i {
  font-size: 18px;
  flex-shrink: 0;
}

.error-content span {
  font-weight: 500;
  line-height: 1.4;
}

.close-btn {
  background: none;
  border: none;
  color: #d63031;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  opacity: 0.7;
  flex-shrink: 0;
}

.close-btn:hover {
  background: rgba(214, 48, 49, 0.1);
  opacity: 1;
  transform: scale(1.1);
}

.close-btn i {
  font-size: 14px;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Variação para sucesso */
.error-message.success {
  background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
  color: #155724;
  border-left-color: #28a745;
  box-shadow: 0 4px 12px rgba(40, 167, 69, 0.15);
}

.error-message.success .close-btn {
  color: #155724;
}

.error-message.success .close-btn:hover {
  background: rgba(21, 87, 36, 0.1);
}

/* Variação para aviso */
.error-message.warning {
  background: linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%);
  color: #856404;
  border-left-color: #ffc107;
  box-shadow: 0 4px 12px rgba(255, 193, 7, 0.15);
}

.error-message.warning .close-btn {
  color: #856404;
}

.error-message.warning .close-btn:hover {
  background: rgba(133, 100, 4, 0.1);
}

@media (max-width: 600px) {
  .error-message {
    padding: 14px 16px;
  }

  .error-content {
    gap: 10px;
  }

  .error-content i {
    font-size: 16px;
  }
}
</style>
