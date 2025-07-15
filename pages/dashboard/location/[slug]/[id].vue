<script lang="ts" setup>
import { locationLog } from "~/lib/db/schema";

const route = useRoute();
const locationStore = useLocationStore();
const {
  currentLocationLog: location,
  currentLocationLogError: error,
  currentLocationLogStatus: status,
} = storeToRefs(locationStore);

const loading = computed(() => status.value === "pending");
const errorMessage = computed(() => error.value?.statusMessage);
</script>

<template>
  <div class="page-content-top">
    <div v-if="loading">
      <div class="loading" />
    </div>
    <div v-if="errorMessage && !loading" class="alert alert-error">
      <h2 class="text-lg">
        {{ errorMessage }}
      </h2>
    </div>
    <div v-if="route.name === 'dashboard-location-slug-id' && locationLog && !loading">
      <h2 class="text-xl">
        {{ locationLog.name }}
      </h2>
      <p class="text-sm">
        {{ locationLog.description }}
      </p>
      <div v-if="!location.locationLogs.length" class="mt-4">
        <p class="text-sm italic">
          Add a location log to get started
        </p>
        <NuxtLink class="btn btn-primary mt-2" :to="{ name: 'dashboard-location-slug-add', params: { slug: route.params.slug } }">
          Add Location log
          <Icon name="tabler:map-pin-plus" size="24" />
        </NuxtLink>
      </div>
    </div>
    <div v-if="route.name === 'dashboard-location-slug' && !loading && location?.locationLogs.length" class="location-list">
      <LocationCard
        v-for="log in location.locationLogs"
        :key="log.id"
        :map-point="createMapPointFromLocationLog(log)"
      >
        <template #top>
          <p class="text-sm italic text-gray-500">
            <span v-if="log.startedAt !== log.endedAt">
              {{ formatDate(log.startedAt) }} / {{ formatDate(log.endedAt) }}
            </span>
            <span v-else>
              {{ formatDate(log.startedAt) }}
            </span>
          </p>
        </template>
      </LocationCard>
    </div>
    <div v-if="route.name !== 'dashboard-location-slug'">
      <NuxtPage />
    </div>
    <AppDialog
      title="Are you sure?"
      description="Deleting this location will also delet all of the associated logs. This cannot be undone."
      confirm-label="Yes"
      confirm-class="btn-error"
      :is-open="isOpen"
      @on-closed="isOpen = false"
      @on-confirmed="confirmDelete"
    />
  </div>
</template>
