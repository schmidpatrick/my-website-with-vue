<template>
  <RouterLink :to="path || ''">
    <div
      class="flex justify-between items-center px-8 py-8 bg-card rounded-3xl sm:px-16"
    >
      <div class="flex flex-col gap-2">
        <p class="text-xs text-muted-foreground text-start">
          {{ year }}<span v-if="scope"> • </span>{{ scope }}
        </p>
        <span class="text-base font-medium text-start">{{ title }}</span>
        <p v-if="description" class="text-sm text-muted-foreground text-start">
          {{ description }}
        </p>
      </div>
      <div>
        <Icon icon="lucide:arrow-right" width="24" height="24" />
      </div>
    </div>
  </RouterLink>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { RouterLink } from "vue-router";

defineProps<{
  title?: string;
  description?: string;
  year?: string;
  scope?: string;
  path?: string;
}>();
</script>
