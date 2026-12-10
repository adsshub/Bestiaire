<script setup>
    import AppHeader from "@/components/AppHeader.vue";
    import AppFooter from "@/components/AppFooter.vue";
</script>

<template>
  <!-- ===== En-tête (présent sur tous les écrans) ===== -->
    <AppHeader />

    <!-- ===== Contenu principal ===== -->
    <main class="mx-auto max-w-6xl px-4 py-10">
      <router-view></router-view>
    </main>

    <!-- ===== Pied de page ===== -->
    <AppFooter />
</template>

<style scoped></style>
