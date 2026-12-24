<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Reaction } from '../data/site';

const props = defineProps<{ reactions: Reaction[] }>();

const filters = ['All', 'Research', 'Projects', 'Awards & Leadership'] as const;
type Filter = (typeof filters)[number];
const active = ref<Filter>('All');

const visible = computed(() =>
  active.value === 'All' ? props.reactions : props.reactions.filter((r) => r.kind === active.value),
);

function openProject(id?: string) {
  if (!id) return;
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }));
}
</script>

<template>
  <section id="reactions" class="reactions reveal" aria-labelledby="reactions-title" style="scroll-margin-top: 5rem">
    <div class="section-head">
      <span class="chapter-word">chapter</span>
      <span class="chapter-num">04</span>
      <h2 id="reactions-title" class="section-title">Catalyzed Reactions</h2>
      <p class="section-sub">
        Internships, projects, awards and leadership — each entry a reaction: conditions in, a role
        (the enzyme) acting, outcomes out.
      </p>
    </div>

    <div class="filters" role="group" aria-label="Filter reactions">
      <button
        v-for="f in filters"
        :key="f"
        type="button"
        class="filter-btn"
        :class="{ active: active === f }"
        :aria-pressed="active === f"
        @click="active = f"
      >
        {{ f }}
      </button>
    </div>

    <ol class="timeline">
      <li v-for="r in visible" :key="r.title + r.date" class="entry">
        <div class="entry-meta">
          <span class="entry-date">{{ r.date }}</span>
          <span class="entry-kind">{{ r.kind }}</span>
        </div>
        <div class="entry-body">
          <h3 class="entry-title">{{ r.title }}</h3>
          <p class="entry-org">{{ r.org }}</p>
          <p class="entry-reaction">
            <span class="rx-substrate">context</span>
            <span class="rx-arrow" aria-hidden="true">⟶</span>
            <span class="pink-tag">{{ r.enzyme }}</span>
            <span class="rx-arrow" aria-hidden="true">⟶</span>
            <span class="rx-product">outcome</span>
          </p>
          <p class="entry-outcome">{{ r.outcome }}</p>
          <div class="entry-foot">
            <span v-for="s in r.skills" :key="s" class="tag">{{ s }}</span>
            <button v-if="r.projectId" type="button" class="entry-link" @click="openProject(r.projectId)">
              View mechanism sheet →
            </button>
          </div>
        </div>
      </li>
    </ol>
    <p v-if="!visible.length" class="empty">No reactions in this category yet.</p>
  </section>
</template>

<style scoped>
.reactions { max-width: 56rem; margin: 0 auto; padding: 1rem 1.5rem 3.5rem; }
.section-head { text-align: center; margin-bottom: 1.4rem; }
.chapter-word { font-family: 'Barlow Condensed', sans-serif; font-size: 1.3rem; color: var(--orange); margin-right: .4rem; }
.chapter-num { font-family: 'Barlow Condensed', sans-serif; font-size: 3.4rem; font-weight: 700; color: var(--orange); line-height: 1; vertical-align: -0.35rem; }
.section-title { margin: .2rem 0 .5rem; font-family: 'Barlow Condensed', sans-serif; font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; text-transform: uppercase; color: var(--blue); }
.section-sub { max-width: 38rem; margin: 0 auto; font-size: 1rem; line-height: 1.6; color: rgba(30,30,30,.82); }

.filters { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin-bottom: 1.8rem; }
.filter-btn {
  appearance: none; cursor: pointer;
  font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; font-weight: 600; letter-spacing: .04em;
  padding: .45rem .9rem; border-radius: 2px;
  border: 1px solid var(--blue); background: transparent; color: var(--blue);
}
.filter-btn:hover { background: rgba(11,79,138,.08); }
.filter-btn.active { background: var(--blue); color: #fff; }

.timeline { list-style: none; margin: 0; padding: 0 0 0 1.6rem; border-left: 2px solid var(--charcoal); position: relative; }
.entry { position: relative; padding: 0 0 1.8rem 1.2rem; }
.entry::before {
  content: ''; position: absolute; left: calc(-1.6rem - 7px); top: .35rem;
  width: 12px; height: 12px; border-radius: 999px;
  background: var(--cream); border: 3px solid var(--pink);
}
.entry-meta { display: flex; flex-wrap: wrap; gap: .5rem; align-items: baseline; margin-bottom: .25rem; }
.entry-date { font-family: 'Inter Variable', Inter, sans-serif; font-size: .75rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--blue); }
.entry-kind { font-family: 'Inter Variable', Inter, sans-serif; font-size: .68rem; letter-spacing: .06em; text-transform: uppercase; color: rgba(30,30,30,.55); }
.entry-title { margin: 0; font-family: 'Barlow Condensed', sans-serif; font-size: 1.45rem; font-weight: 700; text-transform: uppercase; line-height: 1.1; color: var(--blue); }
.entry-org { margin: .25rem 0 .5rem; font-style: italic; font-size: .92rem; color: rgba(30,30,30,.75); }
.entry-reaction { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; margin: 0 0 .55rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; color: rgba(30,30,30,.7); }
.rx-arrow { color: var(--charcoal); }
.entry-outcome { margin: 0; font-size: .97rem; line-height: 1.65; }
.entry-foot { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem; margin-top: .7rem; }
.entry-link {
  appearance: none; background: none; border: 0; cursor: pointer; padding: 0 0 0 .4rem;
  font-family: 'Inter Variable', Inter, sans-serif; font-size: .8rem; font-weight: 600; color: var(--blue);
  text-decoration: underline; text-underline-offset: 3px;
}
.entry-link:hover { color: var(--pink-deep); }
.empty { text-align: center; font-style: italic; color: rgba(30,30,30,.65); }
</style>
