<template>
  <div class="wishlist-form">
    <h3 class="form-title">
      <i class="fas fa-plus"></i>
      Adicionar novo item
    </h3>

    <form @submit.prevent="handleSubmit" class="add-item-form">
      <div class="form-row">
        <div class="form-group name-group">
          <label for="itemName" class="sr-only">Nome do item</label>
          <input
            id="itemName"
            type="text"
            v-model="itemName"
            placeholder="Nome do item"
            maxlength="100"
            required
            :disabled="loading"
            ref="nameInput"
          />
          <div class="char-counter" v-if="itemName.length > 80">
            {{ itemName.length }}/100
          </div>
        </div>

        <div class="form-group price-group">
          <label for="itemPrice" class="sr-only">Preço</label>
          <div class="price-input">
            <span class="currency">R$</span>
            <input
              id="itemPrice"
              type="number"
              v-model="itemPrice"
              placeholder="0,00"
              step="0.01"
              min="0"
              max="999999.99"
              :disabled="loading"
            />
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary"
          :disabled="!canSubmit"
          :class="{ loading: loading }"
        >
          <i class="fas fa-spinner fa-spin" v-if="loading"></i>
          <i class="fas fa-plus" v-else></i>
          <span class="btn-text">{{
            loading ? "Salvando..." : "Adicionar"
          }}</span>
        </button>
      </div>

      <!-- Sugestões rápidas (opcional) -->
      <div
        v-if="showSuggestions && suggestions.length > 0"
        class="quick-suggestions"
      >
        <p class="suggestions-title">Sugestões rápidas:</p>
        <div class="suggestions-list">
          <button
            v-for="suggestion in suggestions"
            :key="suggestion"
            type="button"
            @click="applySuggestion(suggestion)"
            class="suggestion-btn"
          >
            {{ suggestion }}
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
export default {
  name: "WishlistForm",
  props: {
    showSuggestions: {
      type: Boolean,
      default: false,
    },
    suggestions: {
      type: Array,
      default: () => [
        "Smartphone",
        "Notebook",
        "Livro",
        "Tênis",
        "Fone de ouvido",
        "Câmera",
      ],
    },
  },
  emits: ["item-added", "form-error"],
  data() {
    return {
      itemName: "",
      itemPrice: "",
      loading: false,
      errors: {},
    };
  },
  computed: {
    canSubmit() {
      return this.itemName.trim().length > 0 && !this.loading;
    },
    formattedPrice() {
      if (!this.itemPrice) return "";
      return parseFloat(this.itemPrice).toFixed(2);
    },
  },
  methods: {
    async handleSubmit() {
      if (!this.canSubmit) return;

      this.loading = true;
      this.errors = {};

      try {
        const itemData = {
          name: this.itemName.trim(),
          price: this.itemPrice ? parseFloat(this.itemPrice) : null,
        };

        // Validações
        if (itemData.name.length < 2) {
          throw new Error("O nome deve ter pelo menos 2 caracteres");
        }

        if (itemData.price && itemData.price < 0) {
          throw new Error("O preço não pode ser negativo");
        }

        // Emite evento para o componente pai
        this.$emit("item-added", itemData);

        // Limpa o formulário
        this.resetForm();

        // Foca no campo nome para facilitar adição de mais itens
        this.$nextTick(() => {
          this.$refs.nameInput?.focus();
        });
      } catch (error) {
        this.$emit("form-error", error.message);
      } finally {
        this.loading = false;
      }
    },

    applySuggestion(suggestion) {
      this.itemName = suggestion;
      this.$refs.nameInput?.focus();
    },

    resetForm() {
      this.itemName = "";
      this.itemPrice = "";
      this.errors = {};
    },

    focusNameInput() {
      this.$refs.nameInput?.focus();
    },
  },
  mounted() {
    // Foca automaticamente no campo nome quando o componente é montado
    this.$nextTick(() => {
      this.$refs.nameInput?.focus();
    });
  },
};
</script>

<style scoped>
.wishlist-form {
  margin-bottom: 30px;
}

.form-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
}

.form-title i {
  color: #667eea;
  font-size: 1.1rem;
}

.add-item-form {
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  border: 1px solid #e9ecef;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 15px;
  align-items: start;
}

.form-group {
  position: relative;
}

.form-group.name-group {
  min-width: 0; /* Permite que o campo encolha */
}

.form-group input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: #fff;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  transform: translateY(-1px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
}

.form-group input:disabled {
  background: #f8f9fa;
  cursor: not-allowed;
  opacity: 0.7;
}

.price-input {
  position: relative;
  display: flex;
  align-items: center;
}

.currency {
  position: absolute;
  left: 16px;
  color: #667eea;
  font-weight: 600;
  z-index: 1;
  pointer-events: none;
}

.price-group input {
  padding-left: 40px;
  text-align: right;
  width: 120px;
}

.char-counter {
  position: absolute;
  bottom: -20px;
  right: 0;
  font-size: 12px;
  color: #999;
}

.btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 14px 20px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  min-width: 120px;
  justify-content: center;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn.loading {
  position: relative;
}

.btn-text {
  transition: opacity 0.2s ease;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Sugestões rápidas */
.quick-suggestions {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
}

.suggestions-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
  font-weight: 500;
}

.suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-btn {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  color: #495057;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.suggestion-btn:hover {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

/* Responsividade */
@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .price-group input {
    width: 100%;
    text-align: left;
  }

  .btn {
    width: 100%;
    padding: 16px 20px;
  }

  .add-item-form {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .form-title {
    font-size: 1.1rem;
  }

  .add-item-form {
    padding: 15px;
  }

  .form-group input {
    font-size: 16px; /* Evita zoom no iOS */
  }
}

/* Estados de validação */
.form-group.error input {
  border-color: #dc3545;
  background: #fff5f5;
}

.form-group.success input {
  border-color: #28a745;
}

/* Animações */
.add-item-form {
  animation: slideUp 0.4s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

<style scoped>
.add-item-form {
  display: flex;
  gap: clamp(8px, 2vw, 16px);
  margin-bottom: clamp(20px, 5vw, 40px);
  align-items: flex-end;
}
.add-item-form input {
  flex: 1;
  min-width: 0;
}
.add-item-form button {
  padding: clamp(10px, 2.5vw, 16px) clamp(12px, 3vw, 20px);
  white-space: nowrap;
  width: auto;
  margin-bottom: 0;
  flex-shrink: 0;
}
@media (max-width: 374px) {
  .add-item-form {
    flex-direction: column;
  }
  .add-item-form button {
    width: 100%;
  }
}
@media (min-width: 1024px) {
  .add-item-form {
    max-width: 600px;
  }
}
</style>
