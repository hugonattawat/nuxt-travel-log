<script lang="ts" setup>
import type { InsertLocation } from "~/lib/db/schema";

// const { $csrfFetch } = useNuxtApp();
const locationStore = useLocationStore();

async function onSubmit(values: InsertLocation) {
  console.log("updated!", values);
  // await $csrfFetch("/api/location", {
  //     method: "edit",
  //     body: values,
  //   });
  //   navigateTo("/dashboard");
}
</script>

<template>
  <LocationForm
    :on-submit
    :initial-values="locationStore.currentLocation"
  />
</template>
