<script setup lang="ts">
import { computed } from 'vue';
import { highlightParts } from '../lib/search';
import { parseInline } from '../lib/richText';

const props = defineProps<{
  text: string;
  tokens: string[];
  markup?: boolean;
}>();

interface Segment {
  text: string;
  highlight: boolean;
  em: boolean;
}

const parts = computed<Segment[]>(() => {
  const inline = props.markup
    ? parseInline(props.text)
    : [{ type: 'text' as const, value: props.text }];

  return inline.flatMap((token) =>
    highlightParts(token.value, props.tokens).map((part) => ({
      ...part,
      em: token.type === 'em',
    })),
  );
});
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <em v-if="part.em">
      <mark v-if="part.highlight" class="search-hl">{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </em>
    <template v-else>
      <mark v-if="part.highlight" class="search-hl">{{ part.text }}</mark>
      <template v-else>{{ part.text }}</template>
    </template>
  </template>
</template>

<style scoped>
.search-hl {
  background: rgba(252, 224, 236, .95);
  color: inherit;
  padding: 0 .06em;
  border-radius: 2px;
}
</style>
