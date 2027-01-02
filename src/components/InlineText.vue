<script setup lang="ts">
import { computed } from 'vue';
import { parseInline } from '../lib/richText';

const props = defineProps<{ text: string }>();
const tokens = computed(() => parseInline(props.text));
</script>

<template>
  <template v-for="(token, index) in tokens" :key="index">
    <em v-if="token.type === 'em'">{{ token.value }}</em>
    <template v-else>{{ token.value }}</template>
  </template>
</template>
