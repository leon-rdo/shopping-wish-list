<template>
  <div class="wishlist-item" :class="{ purchased: item.purchased }">
    <div class="item-info">
      <div class="item-name">{{ item.name }}</div>
      <div class="item-price" v-if="item.price">
        R$ {{ formatPrice(item.price) }}
      </div>
      <div class="item-date">
        Adicionado em {{ formatDate(item.created_at) }}
      </div>
    </div>

    <div class="item-actions">
      <button
        @click="togglePurchased"
        :class="['btn-icon', { purchased: item.purchased }]"
        :title="
          item.purchased ? 'Marcar como não comprado' : 'Marcar como comprado'
        "
      >
        <i class="fas fa-check-circle"></i>
      </button>

      <button
        @click="confirmDelete"
        class="btn-icon delete"
        title="Remover item"
      >
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  </div>
</template>

<script>
import { formatPrice, formatDate } from "../../utils/formatters";

export default {
  name: "WishlistItem",
  props: {
    item: {
      type: Object,
      required: true,
    },
  },
  emits: ["item-updated", "item-deleted"],
  methods: {
    togglePurchased() {
      const updatedItem = { ...this.item, purchased: !this.item.purchased };
      this.$emit("item-updated", updatedItem);
    },

    confirmDelete() {
      if (confirm("Tem certeza que deseja remover este item?")) {
        this.$emit("item-deleted", this.item.id);
      }
    },

    formatPrice,
    formatDate,
  },
};
</script>

<style scoped>
.wishlist-item {
  background: white;
  padding: clamp(16px, 4vw, 24px);
  border-radius: clamp(12px, 3vw, 15px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  border-left: 4px solid #667eea;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: all 0.3s ease;
  gap: 16px;
}
@media (hover: hover) {
  .wishlist-item:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }
}
.item-info {
  flex: 1;
  min-width: 0;
}
.item-name {
  font-size: clamp(1rem, 3vw, 1.125rem);
  font-weight: 600;
  color: #333;
  margin-bottom: clamp(4px, 1vw, 8px);
  word-wrap: break-word;
  line-height: 1.3;
}
.item-price {
  color: #667eea;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  font-weight: 500;
  margin-bottom: clamp(4px, 1vw, 8px);
}
.item-date {
  color: #999;
  font-size: clamp(0.8rem, 2vw, 0.875rem);
}
.item-actions {
  display: flex;
  gap: clamp(6px, 1.5vw, 12px);
  flex-shrink: 0;
  align-items: flex-start;
}

@media (max-width: 667px) {
  .wishlist-item {
    flex-direction: column;
    align-items: stretch;
  }
  .item-actions {
    align-self: flex-end;
    margin-top: 12px;
  }
}

/* High DPI nuance */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .wishlist-item {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  }
}
</style>
