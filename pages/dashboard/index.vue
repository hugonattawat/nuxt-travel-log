<template>
  <div class="flex-1 flex">
    <div class="bg-base-200 w-64">
      <div class="flex justify-end">
        <Icon name="tabler:chevron-left" size="42" />
      </div>
      <div class="flex flex-col gap-2">
        <NuxtLink class="flex justify-start gap-2 p-2 hover:bg-base-300 hover:cursor-pointer">
          <Icon name="tabler:map" size="24" />
          Locations
        </NuxtLink>
        <NuxtLink class="flex justify-start gap-2 p-2 hover:bg-base-300 hover:cursor-pointer">
          <Icon name="tabler:circle-plus-filled" size="24" />
          Add Location
        </NuxtLink>
        <div class="divider" />
        <NuxtLink to="/sign-out" class="flex justify-start gap-2 p-2 hover:bg-base-300 hover:cursor-pointer">
          <Icon name="tabler:logout-2" size="24" />
          Sign Out
        </NuxtLink>
      </div>
    </div>
    <div class="flex-1 bg-amber-300" />
  </div>
</template>
