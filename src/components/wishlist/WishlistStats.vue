<template>
  <div class="wishlist-stats">
    <h3 class="stats-title">
      <i class="fas fa-chart-bar"></i>
      Estatísticas da sua lista
    </h3>

    <div class="stats-grid">
      <!-- Total de itens -->
      <div class="stat-card primary">
        <div class="stat-icon">
          <i class="fas fa-list-alt"></i>
        </div>
        <div class="stat-content">
          <span class="stat-number">{{ totalItems }}</span>
          <span class="stat-label">{{
            totalItems === 1 ? "Item total" : "Itens totais"
          }}</span>
        </div>
      </div>

      <!-- Itens comprados -->
      <div class="stat-card success">
        <div class="stat-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <div class="stat-content">
          <span class="stat-number">{{ purchasedItems }}</span>
          <span class="stat-label">{{
            purchasedItems === 1 ? "Comprado" : "Comprados"
          }}</span>
          <span class="stat-percentage">({{ purchasedPercentage }}%)</span>
        </div>
      </div>

      <!-- Itens pendentes -->
      <div class="stat-card warning">
        <div class="stat-icon">
          <i class="fas fa-clock"></i>
        </div>
        <div class="stat-content">
          <span class="stat-number">{{ pendingItems }}</span>
          <span class="stat-label">{{
            pendingItems === 1 ? "Pendente" : "Pendentes"
          }}</span>
          <span class="stat-percentage">({{ pendingPercentage }}%)</span>
        </div>
      </div>

      <!-- Total gasto -->
      <div class="stat-card info">
        <div class="stat-icon">
          <i class="fas fa-dollar-sign"></i>
        </div>
        <div class="stat-content">
          <span class="stat-number">R$ {{ totalSpent }}</span>
          <span class="stat-label">Total gasto</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "WishlistStats",
  props: {
    items: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    totalItems() {
      return this.items.length;
    },
    purchasedItems() {
      return this.items.filter((item) => item.purchased).length;
    },
    pendingItems() {
      return this.items.filter((item) => !item.purchased).length;
    },
    purchasedPercentage() {
      if (this.totalItems === 0) return 0;
      return Math.round((this.purchasedItems / this.totalItems) * 100);
    },
    pendingPercentage() {
      if (this.totalItems === 0) return 0;
      return Math.round((this.pendingItems / this.totalItems) * 100);
    },
    totalSpent() {
      return this.items
        .filter((item) => item.purchased && item.price)
        .reduce((total, item) => total + parseFloat(item.price), 0)
        .toFixed(2);
    },
  },
};
</script>

<style scoped>
.wishlist-stats {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
}

.stats-title {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 1.2rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}

.stats-title i {
  color: #6366f1;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.stat-card {
  background: white;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-left: 4px solid;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.stat-card.primary {
  border-color: #6366f1;
}

.stat-card.success {
  border-color: #10b981;
}

.stat-card.warning {
  border-color: #f59e0b;
}

.stat-card.info {
  border-color: #3b82f6;
}

.stat-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-card.primary .stat-icon {
  color: #6366f1;
  background: #eef2ff;
}

.stat-card.success .stat-icon {
  color: #10b981;
  background: #ecfdf5;
}

.stat-card.warning .stat-icon {
  color: #f59e0b;
  background: #fffbeb;
}

.stat-card.info .stat-icon {
  color: #3b82f6;
  background: #eff6ff;
}

.stat-content {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  line-height: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 2px;
}

.stat-percentage {
  font-size: 0.75rem;
  color: #9ca3af;
  margin-top: 2px;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .wishlist-stats {
    padding: 16px;
  }
}
</style>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: clamp(12px, 3vw, 20px);
  margin-top: clamp(20px, 5vw, 40px);
}
.stat-item {
  text-align: center;
  padding: clamp(16px, 4vw, 24px);
  background: rgba(102, 126, 234, 0.1);
  border-radius: clamp(12px, 3vw, 15px);
}
.stat-number {
  display: block;
  font-size: clamp(1.5rem, 4vw, 2rem);
  font-weight: bold;
  color: #667eea;
  margin-bottom: clamp(4px, 1vw, 8px);
  line-height: 1;
}
.stat-label {
  font-size: clamp(0.75rem, 2vw, 0.875rem);
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  line-height: 1.2;
}
@media (max-width: 667px) {
  .stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 668px) and (max-width: 834px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (min-width: 1024px) {
  .stats {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
