<template>
  <div class="app">
    <div class="container">
      <div class="header">
        <h1><i class="fas fa-heart"></i> Minha Lista de Desejos</h1>
        <p v-if="!user">Faça login para começar a criar sua lista de desejos</p>
      </div>

      <!-- Autenticação -->
      <AuthForm
        v-if="!user"
        @auth-success="handleAuthSuccess"
        @auth-error="handleAuthError"
      />

      <!-- App Principal -->
      <div v-else class="app-card">
        <div class="user-info">
          <span>Olá, {{ user.email }}!</span>
          <button @click="signOut" class="btn btn-danger">
            <i class="fa-solid fa-circle-xmark"></i> Sair
          </button>
        </div>

        <WishlistForm @item-added="handleItemAdded" />

        <LoadingSpinner v-if="loadingItems" message="Carregando sua lista..." />

        <template v-else>
          <div v-if="items.length > 0" class="wishlist-items">
            <WishlistItem
              v-for="item in items"
              :key="item.id"
              :item="item"
              @item-updated="handleItemUpdated"
              @item-deleted="handleItemDeleted"
            />
          </div>

          <WishlistEmpty v-else />

          <WishlistStats v-if="items.length > 0" :items="items" />
        </template>
      </div>

      <ErrorMessage v-if="error" :message="error" @close="error = ''" />
    </div>
  </div>
</template>

<script>
import AuthForm from "./components/auth/AuthForm.vue";
import WishlistForm from "./components/wishlist/WishlistForm.vue";
import WishlistItem from "./components/wishlist/WishlistItem.vue";
import WishlistStats from "./components/wishlist/WishlistStats.vue";
import WishlistEmpty from "./components/wishlist/WishlistEmpty.vue";
import LoadingSpinner from "./components/common/LoadingSpinner.vue";
import ErrorMessage from "./components/common/ErrorMessage.vue";
import { useAuth } from "./composables/useAuth";
import { useWishlist } from "./composables/useWishlist";

export default {
  name: "App",
  components: {
    AuthForm,
    WishlistForm,
    WishlistItem,
    WishlistStats,
    WishlistEmpty,
    LoadingSpinner,
    ErrorMessage,
  },
  setup() {
    const { user, signOut } = useAuth();
    const {
      items,
      loadingItems,
      error,
      loadItems,
      addItem,
      updateItem,
      deleteItem,
    } = useWishlist(user);

    return {
      user,
      items,
      loadingItems,
      error,
      signOut,
      loadItems,
      addItem,
      updateItem,
      deleteItem,
    };
  },
  methods: {
    handleAuthSuccess() {
      this.loadItems();
    },
    handleAuthError(errorMessage) {
      this.error = errorMessage;
    },
    handleItemAdded(item) {
      this.items.unshift(item);
    },
    handleItemUpdated(updatedItem) {
      const index = this.items.findIndex((item) => item.id === updatedItem.id);
      if (index !== -1) {
        this.items[index] = updatedItem;
      }
    },
    handleItemDeleted(deletedId) {
      this.items = this.items.filter((item) => item.id !== deletedId);
    },
  },
};
</script>

<style scoped>
.app-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: clamp(12px, 3vw, 20px);
  padding: clamp(20px, 5vw, 40px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 100%;
}
.user-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: clamp(20px, 5vw, 40px);
  padding: clamp(12px, 3vw, 20px);
  background: rgba(102, 126, 234, 0.1);
  border-radius: clamp(8px, 2vw, 12px);
  gap: 16px;
  flex-wrap: wrap;
}
.user-info span {
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  font-weight: 500;
  word-break: break-word;
  flex: 1;
  min-width: 150px;
}
@media (max-width: 374px) {
  .user-info {
    flex-direction: column;
    text-align: center;
  }
  .user-info span {
    min-width: auto;
  }
}
</style>
