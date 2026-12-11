<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useBestiaryStore } from "@/stores/bestiary";

const router = useRouter();
const store = useBestiaryStore();

const name = ref("");
const type = ref("Lac");
const hp = ref("");
const attack = ref("");
const defense = ref("");
const legend = ref("");
const errors = ref({});

function isBetween(value, min, max) {
  return typeof value === "number" && value >= min && value <= max;
}

function validate() {
  const e = {};

  if (name.value.length < 2 || name.value.length > 30) {
    e.name = "Le nom est obligatoire (2 à 30 caractères).";
  }
  if (!isBetween(hp.value, 1, 200)) e.hp = "Entre 1 et 200.";
  if (!isBetween(attack.value, 0, 50)) e.attack = "Entre 0 et 50.";
  if (!isBetween(defense.value, 0, 50)) e.defense = "Entre 0 et 50.";
  if (legend.value.length > 80) e.legend = "80 caractères maximum.";

  errors.value = e;
  return Object.keys(e).length === 0;
}

function submit() {
  if (!validate()) return;

  store.add({
    name: name.value,
    type: type.value,
    hp: hp.value,
    attack: attack.value,
    defense: defense.value,
    legend: legend.value,
  });

  router.push("/");
}
</script>
<template>
    <form
    @submit.prevent="submit"
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
      >DOSSIER CONFIDENTIEL</span
    >

    <div>
      <label for="nom" class="block font-display text-xl tracking-widest"
        >Nom</label
      >
      <input
        id="nom"
        v-model="name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <p v-if="errors.name" class="mt-1 text-base text-sang">
        ⚠ {{ errors.name }}
      </p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest"
        >Type</label
      >
      <select
        id="type"
        v-model="type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option>Lac</option>
        <option>Marais</option>
        <option>Spectre</option>
        <option>Bête</option>
        <option>Savant</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest"
          >♥ PV</label
        >
        <input
          id="pv"
          v-model="hp"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.hp" class="mt-1 text-base text-sang">
          ⚠ {{ errors.hp }}
        </p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest"
          >♠ Attaque</label
        >
        <input
          id="atk"
          v-model="attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.attack" class="mt-1 text-base text-sang">
          ⚠ {{ errors.attack }}
        </p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest"
          >♦ Défense</label
        >
        <input
          id="def"
          v-model="defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.defense" class="mt-1 text-base text-sang">
          ⚠ {{ errors.defense }}
        </p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest"
        >Légende (facultatif)</label
      >
      <textarea
        id="legende"
        v-model="legend"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <p v-if="errors.legend" class="mt-1 text-base text-sang">
        ⚠ {{ errors.legend }}
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink to="/" class="text-encre/70 hover:text-sang">
        ← Retour au bestiaire
      </RouterLink>
    </div>
  </form>
</template>