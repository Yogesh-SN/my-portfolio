<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import type { Reaction } from '../data/site';
import { stripInline } from '../lib/richText';
import InlineText from './InlineText.vue';

const props = defineProps<{ reactions: Reaction[] }>();

const filters = [
  { label: 'Internships', kind: 'Research' },
  { label: 'Awards & Leadership', kind: 'Awards & Leadership' },
] as const;
type FilterKind = (typeof filters)[number]['kind'];
const active = ref<FilterKind>('Research');

const kindLabels: Record<Reaction['kind'], string> = {
  Research: 'Internships',
  'Awards & Leadership': 'Awards & Leadership',
};

const visible = computed(() => props.reactions.filter((r) => r.kind === active.value));

function plainText(value: string | undefined) {
  return stripInline(value ?? '');
}

function openProject(id?: string) {
  if (!id) return;
  window.dispatchEvent(new CustomEvent('open-project', { detail: id }));
}

// Local mechanism drawer for entries carrying their own abstract (e.g. Biozone talks)
const mounted = ref(false);
const selected = ref<Reaction | null>(null);
const lastTrigger = ref<HTMLElement | null>(null);
const drawerRef = ref<HTMLElement | null>(null);
const baseUrl = import.meta.env.BASE_URL.replace(/\/?$/, '/');
let locateTimer: number | undefined;

function imgSrc(path?: string) {
  if (!path) return undefined;
  return `${baseUrl}${path.replace(/^\//, '')}`;
}

function setHash(hash: string) {
  if (window.location.hash !== hash) history.pushState(null, '', hash);
}

function focusDrawer() {
  requestAnimationFrame(() => drawerRef.value?.querySelector<HTMLElement>('[data-autofocus]')?.focus());
}

function locateEntry(id: string) {
  const entry = document.getElementById(`reaction-${id}`);
  if (!entry) return;
  entry.closest('.reveal')?.classList.add('in');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  entry.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  entry.focus({ preventScroll: true });
  entry.classList.add('is-located');
  if (locateTimer) window.clearTimeout(locateTimer);
  locateTimer = window.setTimeout(() => entry.classList.remove('is-located'), 2600);
}

function showAbstract(reaction: Reaction, trigger?: HTMLElement | null, updateHash = true) {
  if (trigger) lastTrigger.value = trigger;
  active.value = reaction.kind;
  selected.value = reaction;
  document.body.style.overflow = 'hidden';
  if (updateHash) setHash(`#reaction-${reaction.id}`);
  focusDrawer();
}

function closeAbstract(fromHistory = false) {
  if (!selected.value && fromHistory) return;
  selected.value = null;
  document.body.style.overflow = '';
  if (!fromHistory) {
    if (window.location.hash.startsWith('#reaction-')) {
      history.pushState(null, '', '#reactions');
    }
    lastTrigger.value?.focus();
  }
}

function openReactionById(id: string, fromHash = false) {
  const reaction = props.reactions.find((item) => item.id === id);
  if (!reaction) return;

  active.value = reaction.kind;
  if (reaction.abstract) {
    showAbstract(reaction, null, !fromHash);
    return;
  }

  selected.value = null;
  document.body.style.overflow = '';
  if (!fromHash) setHash(`#reaction-${reaction.id}`);
  nextTick(() => locateEntry(reaction.id));
}

function syncFromHash() {
  const match = window.location.hash.match(/^#reaction-(.+)$/);
  const reaction = match ? props.reactions.find((item) => item.id === match[1]) : undefined;
  if (reaction) {
    if (reaction.abstract) {
      active.value = reaction.kind;
      if (selected.value?.id !== reaction.id) showAbstract(reaction, null, false);
    } else {
      openReactionById(reaction.id, true);
    }
    return;
  }
  selected.value = null;
  document.body.style.overflow = '';
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selected.value) closeAbstract();
}

function onOpenReactionEvent(e: Event) {
  const id = (e as CustomEvent<string>).detail;
  if (id) openReactionById(id);
}

function onCloseSheets() {
  selected.value = null;
  document.body.style.overflow = '';
}

onMounted(() => {
  mounted.value = true;
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('open-reaction', onOpenReactionEvent);
  window.addEventListener('close-sheets', onCloseSheets);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncFromHash);
  window.removeEventListener('popstate', syncFromHash);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('open-reaction', onOpenReactionEvent);
  window.removeEventListener('close-sheets', onCloseSheets);
  if (locateTimer) window.clearTimeout(locateTimer);
  document.body.style.overflow = '';
});
</script>

<template>
  <section id="reactions" class="reactions reveal" aria-labelledby="reactions-title" style="scroll-margin-top: 5rem">
    <img class="side-protein right" :src="`${baseUrl}images/haemoglobin-tetramer.webp`" alt="" aria-hidden="true" loading="lazy" />
    <div class="section-head">
      <span class="chapter-word">chapter</span>
      <span class="chapter-num">05</span>
      <h2 id="reactions-title" class="section-title">Catalyzed Reactions</h2>
      <p class="section-sub">
        Internships, training, awards and leadership — each entry a reaction: conditions in, a role
        (the enzyme) acting, outcomes out.
      </p>
    </div>

    <div class="filters" role="group" aria-label="Filter reactions">
      <button
        v-for="f in filters"
        :key="f.kind"
        type="button"
        class="filter-btn"
        :class="{ active: active === f.kind }"
        :aria-pressed="active === f.kind"
        @click="active = f.kind"
      >
        {{ f.label }}
      </button>
    </div>

    <ol class="timeline">
      <li
        v-for="r in visible"
        :id="`reaction-${r.id}`"
        :key="r.id"
        class="entry"
        tabindex="-1"
      >
        <div class="entry-meta">
          <span class="entry-date">{{ r.date }}</span>
          <span class="entry-kind">{{ kindLabels[r.kind] }}</span>
        </div>
        <div class="entry-body">
          <h3 class="entry-title"><InlineText :text="r.title" /></h3>
          <p class="entry-org">{{ r.org }}</p>
          <p class="entry-reaction">
            <span class="rx-substrate">context</span>
            <span class="rx-arrow" aria-hidden="true">⟶</span>
            <span class="pink-tag">{{ r.enzyme }}</span>
            <span class="rx-arrow" aria-hidden="true">⟶</span>
            <span class="rx-product">outcome</span>
          </p>
          <p class="entry-outcome"><InlineText :text="r.outcome" /></p>
          <div class="entry-foot">
            <span v-for="s in r.skills" :key="s" class="tag"><InlineText :text="s" /></span>
            <button v-if="r.abstract" type="button" class="entry-link" @click="openAbstract(r, $event.currentTarget as HTMLElement)">
              View mechanism →
            </button>
            <button v-else-if="r.projectId" type="button" class="entry-link" @click="openProject(r.projectId)">
              View mechanism sheet →
            </button>
          </div>
        </div>
      </li>
    </ol>
    <p v-if="!visible.length" class="empty">No reactions in this category yet.</p>

    <Teleport v-if="mounted" to="body">
      <div v-if="selected" class="overlay" role="presentation" @click.self="closeAbstract()">
        <div ref="drawerRef" class="drawer" role="dialog" aria-modal="true" aria-labelledby="reaction-drawer-title">
        <button type="button" class="close-btn" data-autofocus @click="closeAbstract()" aria-label="Close mechanism">✕</button>
        <p class="drawer-fig">{{ selected.date }} · {{ kindLabels[selected.kind] }}</p>
        <h3 id="reaction-drawer-title" class="drawer-title"><InlineText :text="selected.title" /></h3>
        <p class="drawer-org">{{ selected.org }}</p>
        <img v-if="selected.image" :src="imgSrc(selected.image)" :alt="plainText(selected.imageCaption || selected.title)" class="drawer-img" />
        <p v-if="selected.imageCaption" class="drawer-caption"><InlineText :text="selected.imageCaption" /></p>
        <div class="rx-box">
          <span class="pink-tag">{{ selected.enzyme }}</span>
        </div>
        <h4 class="drawer-h">Abstract — mechanism</h4>
        <ol class="mechanism-list">
          <li v-for="(para, i) in selected.abstract" :key="i"><InlineText :text="para" /></li>
        </ol>
        <div v-if="selected.links?.length" class="drawer-links">
          <a v-for="l in selected.links" :key="l.href" :href="l.href" target="_blank" rel="noopener">{{ l.label }} ↗</a>
        </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.reactions { position: relative; max-width: 56rem; margin: 0 auto; padding: 1rem 1.5rem 3.5rem; }
.side-protein { position: absolute; top: 8rem; right: -8rem; width: 11rem; height: auto; opacity: .45; pointer-events: none; user-select: none; }
@media (max-width: 1240px) { .side-protein { display: none; } }
.overlay { position: fixed; inset: 0; z-index: 80; background: rgba(30,30,30,.55); display: flex; justify-content: flex-end; }
.drawer { position: relative; width: min(42rem, 100%); height: 100%; overflow-y: auto; background: var(--cream); border-left: 6px solid var(--blue); padding: 2rem 2rem 3rem; box-shadow: -8px 0 24px rgba(30,30,30,.25); text-align: left; }
.close-btn { position: absolute; top: 1rem; right: 1rem; width: 2.4rem; height: 2.4rem; border-radius: 999px; border: 1px solid var(--rule); background: #fff; cursor: pointer; font-size: 1rem; color: var(--blue); }
.drawer-fig { margin: 0; font-family: 'Inter Variable', Inter, sans-serif; font-size: .75rem; letter-spacing: .1em; text-transform: uppercase; color: var(--orange); font-weight: 700; }
.drawer-title { margin: .4rem 3rem .6rem 0; font-family: 'Barlow Condensed', sans-serif; font-size: 2rem; font-weight: 700; text-transform: uppercase; line-height: 1.05; color: var(--blue); }
.drawer-org { margin: 0 0 1rem; font-style: italic; font-size: .92rem; color: rgba(30,30,30,.75); }
.drawer-img { display: block; width: auto; max-width: 100%; max-height: 24rem; height: auto; margin: .2rem auto 0; border-radius: 2px; }
.drawer-caption { font-size: .8rem; color: rgba(30,30,30,.7); text-align: center; margin: .45rem auto 1.2rem; max-width: 32rem; line-height: 1.45; }
.rx-box { background: rgba(255,255,255,.7); border: 1px solid var(--rule); padding: .8rem 1rem; margin-bottom: 1.2rem; }
.drawer-h { margin: 1.2rem 0 .6rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--blue); }
.mechanism-list { margin: 0; padding-left: 1.3rem; }
.mechanism-list li { font-size: .98rem; line-height: 1.65; margin-bottom: .7rem; }
.drawer-links { margin-top: 1.2rem; }
.drawer-links a { font-family: 'Inter Variable', Inter, sans-serif; font-weight: 600; font-size: .9rem; }
@media (max-width: 820px) { .drawer { width: 100%; border-left: 0; border-top: 6px solid var(--blue); } }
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
.entry { position: relative; padding: 0 0 1.8rem 1.2rem; border-radius: 2px; transition: background-color .25s ease, box-shadow .25s ease; }
.entry:focus { outline: none; }
.entry:focus-visible { outline: 3px solid var(--focus); outline-offset: 4px; }
.entry.is-located { background: rgba(252, 224, 236, .75); box-shadow: 0 0 0 8px rgba(252, 224, 236, .75); }
.entry::before {
  /* centred on the 2px timeline rule: line centre sits 1.6rem + 1px left of the entry */
  content: ''; position: absolute; left: calc(-1.6rem - 8px); top: .35rem;
  width: 14px; height: 14px; border-radius: 999px;
  background: var(--cream); border: 3px solid var(--pink);
}
.entry-meta { display: flex; flex-wrap: wrap; gap: .5rem; align-items: baseline; margin-bottom: .25rem; }
.entry-date { font-family: 'Inter Variable', Inter, sans-serif; font-size: .75rem; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--blue); }
.entry-kind { font-family: 'Inter Variable', Inter, sans-serif; font-size: .68rem; letter-spacing: .06em; text-transform: uppercase; color: rgba(30,30,30,.55); }
.entry-title { margin: 0; font-family: 'Barlow Condensed', sans-serif; font-size: 1.45rem; font-weight: 700; text-transform: uppercase; line-height: 1.1; color: var(--blue); }
.entry-title :deep(em), .drawer-title :deep(em) { text-transform: none; }
.entry-org { margin: .25rem 0 .5rem; font-style: italic; font-size: .92rem; color: rgba(30,30,30,.75); }
.entry-reaction { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem; margin: 0 0 .55rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; color: rgba(30,30,30,.7); }
.rx-arrow { color: var(--charcoal); font-weight: 700; font-size: 1.05rem; }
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
