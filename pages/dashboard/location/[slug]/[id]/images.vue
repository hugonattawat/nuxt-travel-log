<script lang="ts" setup>
import { FetchError } from "ofetch";

const { $csrfFetch } = useNuxtApp();
const image = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const loading = ref(false);
const route = useRoute();
const locationStore = useLocationStore();
const errorMessage = ref("");

const {
  currentLocationLog: locationLog,
} = storeToRefs(locationStore);

function selectImage(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    image.value = file;
    previewUrl.value = URL.createObjectURL(file);
  }
}

async function getChecksum(blob: Blob) {
  const arrayBuffer = await blob.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer);
  return btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));
}

async function uploadImage() {
  if (!image.value || !previewUrl.value)
    return;

  loading.value = true;
  errorMessage.value = "";
  const previewImage = new Image();
  previewImage.addEventListener("load", async () => {
    const width = Math.min(1000, previewImage.width);
    const resized = await createImageBitmap(previewImage, {
      resizeWidth: width,
    });
    const canvas = new OffscreenCanvas(width, resized.height);
    canvas.getContext("bitmaprenderer")?.transferFromImageBitmap(resized);
    const blob = await canvas.convertToBlob({
      type: "image/jpeg",
      quality: 0.9,
    });

    const checkSum = await getChecksum(blob);

    try {
      const { fields, key, url } = await $csrfFetch(`/api/locations/${route.params.slug}/${route.params.id}/sign-image`, {
        method: "POST",
        body: {
          contentLength: blob.size,
          checkSum,
        },
      });

      const formData = new FormData();

      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value as string);
      });
      formData.append("file", blob);

      $fetch(url, {
        method: "POST",
        body: formData,
        headers: {
          "x-amz-checksum-algorithm": "SHA256",
        },
      });

      console.log(`${url}/${key}`);
    }
    catch (e) {
      if (e instanceof FetchError) {
        errorMessage.value = (e as FetchError).statusMessage || "Unknown error";
      }
      else if (e instanceof Error) {
        errorMessage.value = (e as Error).message;
      }
      else {
        errorMessage.value = "Unknown error";
      }
    }

    loading.value = false;
  });
  previewImage.src = previewUrl.value;
}
</script>

<template>
  <div>
    <!-- ✅ Single root element -->
    <h2 class="mb-2">
      add {{ locationLog?.name || "loading" }} image
    </h2>
    <div class="flex gap-2 flex-col w-72">
      <div class="bg-gray-500 h-30 w-full flex justify-center items-center h-28 p-1 relative">
        <p v-if="!previewUrl" class="text-center text-white">
          Select an image
        </p>
        <img
          v-else
          :src="previewUrl"
          class="h-full object-cover"
          alt="upload preview"
        >
        <div v-if="loading || errorMessage" class="size-full absolute flex justify-center items-center bg-black opacity-50">
          <div v-if="loading" class="loading loading-lg" />
          <div v-else-if="errorMessage" class="error">
            {{ errorMessage }}
          </div>
        </div>
      </div>
      <input
        type="file"
        class="file-input"
        :disabled="loading"
        @change="selectImage"
      >
      <button
        class="btn btn-primary"
        :disabled="!image"
        @click="uploadImage"
      >
        Upload
      </button>
    </div>
  </div>
</template>
