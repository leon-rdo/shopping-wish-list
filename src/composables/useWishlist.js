import { ref, watch } from 'vue'
import { supabase } from '../utils/supabase'

export function useWishlist(user) {
  const items = ref([])
  const loadingItems = ref(false)
  const error = ref('')

  // Carrega itens quando user muda
  watch(user, (newUser) => {
    if (newUser) {
      loadItems()
    } else {
      items.value = []
    }
  }, { immediate: true })

  const loadItems = async () => {
    if (!user.value) return
    
    loadingItems.value = true
    try {
      const { data, error: loadError } = await supabase
        .from('wishlist_items')
        .select('*')
        .eq('user_id', user.value.id)
        .order('created_at', { ascending: false })

      if (loadError) throw loadError
      items.value = data || []
    } catch (err) {
      error.value = 'Erro ao carregar sua lista. Tente novamente.'
      console.error('Erro ao carregar itens:', err)
    } finally {
      loadingItems.value = false
    }
  }

  const addItem = async (name, price) => {
    if (!user.value) return

    const { data, error: addError } = await supabase
      .from('wishlist_items')
      .insert({
        name: name.trim(),
        price: price || null,
        user_id: user.value.id,
        purchased: false
      })
      .select()
      .single()

    if (addError) throw addError
    return data
  }

  const updateItem = async (id, updates) => {
    if (!user.value) return

    const { error: updateError } = await supabase
      .from('wishlist_items')
      .update(updates)
      .eq('id', id)
      .eq('user_id', user.value.id)

    if (updateError) throw updateError
  }

  const deleteItem = async (id) => {
    if (!user.value) return

    const { error: deleteError } = await supabase
      .from('wishlist_items')
      .delete()
      .eq('id', id)
      .eq('user_id', user.value.id)

    if (deleteError) throw deleteError
  }

  return {
    items,
    loadingItems,
    error,
    loadItems,
    addItem,
    updateItem,
    deleteItem
  }
}