<script lang="ts" setup>
import { NYC } from "~/lib/constants";
import { useMapStore } from "~/stores/map";

const colorMode = useColorMode();
const mapStore = useMapStore();
const style = computed(() => colorMode.value === "dark" ? "/styles/dark.json" : "https://tiles.openfreemap.org/styles/liberty");
const zoom = 3;

onMounted(() => {
  mapStore.init();
});
</script>

<template>
  <MglMap
    :map-style="style"
    :center="NYC"
    :zoom="zoom"
  >
    <MglNavigationControl />
    <MglMarker
      v-for="point in mapStore.mapPoints"
      :key="point.id"
      :coordinates="[point.long, point.lat]"
    >
      <template #marker>
        <div class="tooltip tooltip-top" :data-tip="point.label">
          <button class="btn">
            {{ point.label }}
          </button>
        </div>
        <Icon
          name="tabler:map-pin-filled"
          size="30"
          class="text-primary"
        />
      </template>
    </MglMarker>
  </MglMap>
</template>
