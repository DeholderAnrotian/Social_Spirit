<template>
  <main>
    <div class="items-center justify-center text-center text-4xl font-bold text-primary py-80">
      <h1>
        这里是事件{{ event.id }}的传播路径!
      </h1>
    </div>
  </main>
</template>

<script setup lang="ts">
import { type eventDetail } from '@/interfaces/event';

defineProps<{ event: eventDetail }>()

</script>