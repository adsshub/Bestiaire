import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'bestiaire-v1'

const SEED = [
  { id: 1, name: 'La Chose des roseaux', type: 'Marais', hp: 40, attack: 12, defense: 6,
    legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.", isFavorite: false },
  { id: 2, name: 'Le Veilleur du phare', type: 'Spectre', hp: 55, attack: 18, defense: 4,
    legend: "Son faisceau balaie le lac. Il cherche quelqu'un.", isFavorite: false },
  { id: 3, name: "L'Écailleux du lac noir", type: 'Lac', hp: 80, attack: 25, defense: 15,
    legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.", isFavorite: false },
  { id: 4, name: 'La Momie du grenier', type: 'Spectre', hp: 35, attack: 15, defense: 20,
    legend: 'Enroulée de bandelettes, elle attend dans la poussière.', isFavorite: false },
  { id: 5, name: 'Le Loup-garou du brouillard', type: 'Bête', hp: 120, attack: 22, defense: 18,
    legend: "On l'entend hurler quand la brume monte du marais.", isFavorite: false },
  { id: 6, name: 'Le Savant maudit', type: 'Savant', hp: 70, attack: 30, defense: 10,
    legend: 'Il voulait réveiller les morts. Il a réveillé pire.', isFavorite: false },
]

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (Array.isArray(saved)) return saved
  } catch {
    // contenu illisible : on ignore
  }
  return SEED.map((creature) => ({ ...creature }))
}

export const useBestiaryStore = defineStore('bestiary', () => {
  const creatures = ref(load())

  const favorites = computed(() => creatures.value.filter((c) => c.isFavorite))
  const favoritesCount = computed(() => favorites.value.length)
  const totalHp = computed(() => favorites.value.reduce((sum, c) => sum + c.hp, 0))
  const totalAttack = computed(() => favorites.value.reduce((sum, c) => sum + c.attack, 0))
  const averageAttack = computed(() =>
  favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value
)
  const creaturesCount = computed(() => creatures.value.length)

  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id)
    if (creature) creature.isFavorite = !creature.isFavorite
  }

  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id)
  }

  function add(creature) {
  const last = creatures.value[creatures.value.length - 1]
  const nextId = last ? last.id + 1 : 1
  creatures.value.push({
    id: nextId,
    name: creature.name,
    type: creature.type,
    hp: creature.hp,
    attack: creature.attack,
    defense: creature.defense,
    legend: creature.legend,
    isFavorite: false,
  })
  }

  watch(
    creatures,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true }
  )

  return {
  creatures,
  creaturesCount,
  favorites,
  favoritesCount,
  totalHp,
  totalAttack,
  averageAttack,
  toggleFavorite,
  remove,
  add,
}
})