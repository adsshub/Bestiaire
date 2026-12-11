import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useBestiaryStore = defineStore('bestiary', () => {
  const creatures = ref([
    { id: 1, name: 'La Chose des roseaux', type: 'Marais', pv: 40, attack: 12, defense: 6,
      legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.", isFavorite: false },
    { id: 2, name: 'Le Veilleur du phare', type: 'Spectre', pv: 55, attack: 18, defense: 4,
      legend: "Son faisceau balaie le lac. Il cherche quelqu'un.", isFavorite: false },
    { id: 3, name: "L'Écailleux du lac noir", type: 'Lac', pv: 80, attack: 25, defense: 15,
      legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.", isFavorite: false },
    { id: 4, name: 'La Momie du grenier', type: 'Spectre', pv: 35, attack: 15, defense: 20,
      legend: 'Enroulée de bandelettes, elle attend dans la poussière.', isFavorite: false },
    { id: 5, name: 'Le Loup-garou du brouillard', type: 'Bête', pv: 120, attack: 22, defense: 18,
      legend: "On l'entend hurler quand la brume monte du marais.", isFavorite: false },
    { id: 6, name: 'Le Savant maudit', type: 'Savant', pv: 70, attack: 30, defense: 10,
      legend: 'Il voulait réveiller les morts. Il a réveillé pire.', isFavorite: false },
  ])

  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id)
    if (creature) creature.isFavorite = !creature.isFavorite
  }

  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id)
  }

  return { creatures, toggleFavorite, remove }
})