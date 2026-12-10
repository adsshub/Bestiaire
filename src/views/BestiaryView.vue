<script setup>
    import CreaturesList from "@/components/CreaturesList.vue";
    import FavoritesAside from "@/components/FavoritesAside.vue";
</script>

<template>
    <!-- ===== Écran 1 : le bestiaire ===== -->
    <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
      <!-- Liste des créatures -->
      <div class="lg:col-span-2">
        <CreaturesList />
      </div>

      <!-- Résumé des favoris -->
      <FavoritesAside />
    </section>
</template>