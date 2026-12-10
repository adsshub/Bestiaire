
<script setup>
import CreatureCard from "@/components/CreatureCard.vue";
</script>

<template>
  <div>
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">
        Bestiaire
      </h1>

      <p class="font-display text-xl tracking-widest text-algue">
        6 créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">

      <!-- Carte 1 -->
      <CreatureCard
        class="-rotate-1"
        :creature="{
          id: 1,
          name: 'La Chose des roseaux',
          type: 'Marais',
          legend: 'Ça bruisse dans les roseaux. Et ce n’est pas le vent.',
          pv: 40,
          attack: 12,
          defense: 6,
          isFavorite: true
        }"
      />

      <!-- Carte 2 -->
      <CreatureCard
        class="rotate-1"
        :creature="{
          id: 2,
          name: 'Le Veilleur du phare',
          type: 'Spectre',
          legend: 'Son faisceau balaie le lac. Il cherche quelqu’un.',
          pv: 55,
          attack: 18,
          defense: 4,
          isFavorite: true
        }"
      />

      <!-- Carte 3 -->
      <CreatureCard
        class="-rotate-1"
        :creature="{
          id: 3,
          name: 'L’Écailleux du lac noir',
          type: 'Lac',
          legend: 'Venue des profondeurs, elle n’a jamais pardonné aux baigneurs.',
          pv: 80,
          attack: 25,
          defense: 15,
          isFavorite: false
        }"
      />

      <!-- Carte 4 -->
      <CreatureCard
        class="rotate-1"
        :creature="{
          id: 4,
          name: 'La Momie du grenier',
          type: 'Spectre',
          legend: 'Enroulée de bandelettes, elle attend dans la poussière.',
          pv: 35,
          attack: 15,
          defense: 20,
          isFavorite: false
        }"
      />

      <!-- Carte 5 -->
      <CreatureCard
        class="-rotate-1"
        :creature="{
          id: 5,
          name: 'Le Loup-garou du brouillard',
          type: 'Bête',
          legend: 'On l’entend hurler quand la brume monte du marais.',
          pv: 120,
          attack: 22,
          defense: 18,
          isFavorite: false
        }"
      />

      <!-- Carte 6 -->
      <CreatureCard
        class="rotate-1"
        :creature="{
          id: 6,
          name: 'Le Savant maudit',
          type: 'Savant',
          legend: 'Il voulait réveiller les morts. Il a réveillé pire.',
          pv: 70,
          attack: 30,
          defense: 10,
          isFavorite: false
        }"
      />

    </div>
  </div>
</template>
