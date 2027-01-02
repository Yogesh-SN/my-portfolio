<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { CourseWork } from '../data/site';
import { stripInline } from '../lib/richText';
import InlineText from './InlineText.vue';

const props = defineProps<{ coursework: CourseWork[]; baseUrl: string }>();

const mounted = ref(false);
const selectedId = ref<string | null>(null);
const lastTrigger = ref<HTMLElement | null>(null);
const drawerRef = ref<HTMLElement | null>(null);
const showAll = ref(false);

const visibleCount = 2;
const visibleCoursework = computed(() =>
  showAll.value ? props.coursework : props.coursework.slice(0, visibleCount),
);
const extraCount = computed(() => Math.max(0, props.coursework.length - visibleCount));

const selected = computed(() => props.coursework.find((c) => c.id === selectedId.value) ?? null);

function imgSrc(path?: string) {
  if (!path) return undefined;
  return props.baseUrl + path.replace(/^\//, '');
}

function plainText(value: string | undefined) {
  return stripInline(value ?? '');
}

function showCourse(id: string, trigger?: HTMLElement | null, updateHash = true) {
  if (!props.coursework.some((c) => c.id === id)) return;
  if (trigger) lastTrigger.value = trigger;
  showAll.value = true;
  selectedId.value = id;
  if (updateHash && window.location.hash !== `#course-${id}`) {
    history.pushState(null, '', `#course-${id}`);
  }
}

function openCourse(id: string, trigger?: HTMLElement | null) {
  showCourse(id, trigger, true);
}

function closeCourse(fromHistory = false) {
  if (!selectedId.value && fromHistory) return;
  selectedId.value = null;
  if (!fromHistory) {
    if (window.location.hash.startsWith('#course-')) {
      history.pushState(null, '', '#coursework');
    }
    lastTrigger.value?.focus();
  }
}

function syncFromHash() {
  const match = window.location.hash.match(/^#course-(.+)$/);
  const course = match ? props.coursework.find((c) => c.id === match[1]) : undefined;
  if (course) {
    showCourse(course.id, null, false);
  } else {
    selectedId.value = null;
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedId.value) closeCourse();
}

function onOpenEvent(e: Event) {
  const id = (e as CustomEvent<string>).detail;
  if (id) openCourse(id);
}

function onCloseSheets() {
  selectedId.value = null;
}

watch(selectedId, (id) => {
  document.body.style.overflow = id ? 'hidden' : '';
  if (id) {
    nextTick(() => {
      requestAnimationFrame(() => drawerRef.value?.querySelector<HTMLElement>('[data-autofocus]')?.focus());
    });
  }
});

onMounted(() => {
  mounted.value = true;
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('open-course', onOpenEvent);
  window.addEventListener('close-sheets', onCloseSheets);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncFromHash);
  window.removeEventListener('popstate', syncFromHash);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('open-course', onOpenEvent);
  window.removeEventListener('close-sheets', onCloseSheets);
  document.body.style.overflow = '';
});
</script>

<template>
  <section id="coursework" class="coursework reveal" aria-labelledby="coursework-title" style="scroll-margin-top: 5rem">
    <img class="side-protein left" :src="`${baseUrl}images/hero-bottom-right.webp`" alt="" aria-hidden="true" loading="lazy" />
    <div class="section-head">
      <span class="chapter-word">chapter</span>
      <span class="chapter-num">04</span>
      <h2 id="coursework-title" class="section-title">Course Work</h2>
      <p class="section-sub">
        Individual (not group) coursework — presentations and assignments from the degree, each
        with its mechanism sheet and a link to the source.
      </p>
    </div>

    <div id="coursework-cards" class="cards">
      <article v-for="c in visibleCoursework" :key="c.id" class="card">
        <div class="card-top">
          <div>
            <span class="card-fig">{{ c.figure }}</span>
            <h3 class="card-title"><InlineText :text="c.title" /></h3>
            <p class="card-category">{{ c.category }}</p>
          </div>
          <span class="pink-tag">{{ c.status }}</span>
        </div>
        <p class="card-hook"><InlineText :text="c.hook" /></p>
        <div class="reaction-line"><span class="rx-label">input</span> <InlineText :text="c.input" /></div>
        <div class="reaction-line enzyme-line"><span class="pink-tag">{{ c.enzyme }}</span></div>
        <div class="reaction-line"><span class="rx-label">output</span> <InlineText :text="c.output" /></div>
        <div class="card-tags">
          <span v-for="t in c.tags" :key="t" class="tag"><InlineText :text="t" /></span>
        </div>
        <button type="button" class="open-btn" :data-course="c.id" @click="openCourse(c.id, $event.currentTarget as HTMLElement)">
          View mechanism sheet <span aria-hidden="true">→</span>
        </button>
      </article>
    </div>

    <div v-if="extraCount > 0" class="more-row">
      <button
        type="button"
        class="more-toggle"
        :aria-expanded="showAll"
        aria-controls="coursework-cards"
        @click="showAll = !showAll"
      >
        <span>{{ showAll ? 'Collapse coursework' : `Show ${extraCount} more coursework` }}</span>
        <span class="more-chevron" :class="{ open: showAll }" aria-hidden="true">▾</span>
      </button>
    </div>

    <Teleport v-if="mounted" to="body">
      <div v-if="selected" class="overlay" role="presentation" @click.self="closeCourse()">
        <div ref="drawerRef" class="drawer" role="dialog" aria-modal="true" :aria-labelledby="`drawer-title-${selected.id}`">
        <button type="button" class="close-btn" data-autofocus @click="closeCourse()" aria-label="Close mechanism sheet">✕</button>
        <p class="drawer-fig">{{ selected.figure }} · {{ selected.category }}</p>
        <h3 :id="`drawer-title-${selected.id}`" class="drawer-title"><InlineText :text="selected.title" /></h3>
        <p class="drawer-status"><span class="pink-tag">{{ selected.status }}</span></p>
        <img v-if="selected.image" :src="imgSrc(selected.image)" :alt="plainText(selected.imageCaption || selected.title)" class="drawer-img" />
        <p v-if="selected.imageCaption" class="drawer-caption"><InlineText :text="selected.imageCaption" /></p>
        <div class="rx-box">
          <p><span class="rx-label">Input</span> <InlineText :text="selected.input" /></p>
          <p><span class="pink-tag">{{ selected.enzyme }}</span></p>
          <p><span class="rx-label">Output</span> <InlineText :text="selected.output" /></p>
        </div>
        <h4 class="drawer-h">Abstract — mechanism</h4>
        <ol class="mechanism-list">
          <li v-for="(para, i) in selected.mechanism" :key="i"><InlineText :text="para" /></li>
        </ol>
        <div class="drawer-tags">
          <span v-for="t in selected.tags" :key="t" class="tag"><InlineText :text="t" /></span>
        </div>
        <div v-if="selected.links.length" class="drawer-links">
          <a v-for="l in selected.links" :key="l.href" :href="l.href" target="_blank" rel="noopener">{{ l.label }} ↗</a>
        </div>
      </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.coursework { position: relative; max-width: 72rem; margin: 0 auto; padding: 1.5rem 1.5rem 3.5rem; }
.coursework > * { position: relative; z-index: 1; }
.side-protein { position: absolute; top: 6rem; width: 10rem; height: auto; opacity: .45; pointer-events: none; user-select: none; z-index: 0; }
.side-protein.left { left: -2rem; }
@media (max-width: 1240px) { .side-protein { display: none; } }
.section-head { text-align: center; margin-bottom: 1.4rem; }
.chapter-word { font-family: 'Barlow Condensed', sans-serif; font-size: 1.3rem; color: var(--orange); margin-right: .4rem; }
.chapter-num { font-family: 'Barlow Condensed', sans-serif; font-size: 3.4rem; font-weight: 700; color: var(--orange); line-height: 1; vertical-align: -0.35rem; }
.section-title { margin: .2rem 0 .5rem; font-family: 'Barlow Condensed', sans-serif; font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; text-transform: uppercase; color: var(--blue); }
.section-sub { max-width: 40rem; margin: 0 auto; font-size: 1rem; line-height: 1.6; color: rgba(30,30,30,.82); }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.4rem; align-items: start; }
.more-row { display: flex; justify-content: center; margin-top: 1.7rem; }
.more-toggle { appearance: none; cursor: pointer; display: inline-flex; align-items: center; gap: .55rem; background: rgba(255,255,255,.78); color: var(--blue); border: 2px solid var(--blue); border-radius: 2px; padding: .62rem 1.25rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .8rem; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
.more-toggle:hover { background: var(--blue); color: #fff; }
.more-chevron { display: inline-block; transition: transform .2s ease; }
.more-chevron.open { transform: rotate(180deg); }
.card { background: rgba(255,255,255,.78); border: 1px solid var(--rule); border-top: 5px solid var(--pink); border-radius: 2px; box-shadow: 0 1px 3px rgba(30,30,30,.08); padding: 1.25rem 1.35rem; }
.card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: .75rem; margin-bottom: .6rem; }
.card-fig { font-family: 'Barlow Condensed', sans-serif; font-size: .8rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--orange); }
.card-title { margin: .15rem 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 1.4rem; font-weight: 700; text-transform: uppercase; line-height: 1.05; color: var(--blue); }
.card-title :deep(em), .drawer-title :deep(em) { text-transform: none; }
.card-category { margin: .3rem 0 0; font-family: 'Inter Variable', Inter, sans-serif; font-size: .72rem; letter-spacing: .06em; text-transform: uppercase; color: rgba(30,30,30,.6); }
.card-hook { font-size: .96rem; line-height: 1.6; margin: 0 0 .9rem; }
.rx-label { font-family: 'Inter Variable', Inter, sans-serif; font-style: italic; font-weight: 600; font-size: .72rem; color: var(--blue); margin-right: .35rem; }
.reaction-line { font-size: .9rem; line-height: 1.5; margin: 0 0 .4rem; }
.enzyme-line { margin: .55rem 0 .55rem 1.2rem; }
.enzyme-line .pink-tag, .card-top .pink-tag { display: inline-block; white-space: normal; line-height: 1.4; overflow-wrap: anywhere; }
.card-top .pink-tag { flex-shrink: 0; text-align: right; }
.card-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin: .8rem 0 1rem; }
.open-btn { appearance: none; cursor: pointer; background: var(--blue); color: #fff; border: 0; border-radius: 2px; padding: .55rem 1rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; }
.open-btn:hover { background: var(--blue-light); }
.overlay { position: fixed; inset: 0; z-index: 80; background: rgba(30,30,30,.55); display: flex; justify-content: flex-end; }
.drawer { position: relative; width: min(42rem, 100%); height: 100%; overflow-y: auto; background: var(--cream); border-left: 6px solid var(--pink); padding: 2rem 2rem 3rem; box-shadow: -8px 0 24px rgba(30,30,30,.25); }
.close-btn { position: absolute; top: 1rem; right: 1rem; width: 2.4rem; height: 2.4rem; border-radius: 999px; border: 1px solid var(--rule); background: #fff; cursor: pointer; font-size: 1rem; color: var(--blue); }
.drawer-fig { margin: 0 3rem 0 0; font-family: 'Inter Variable', Inter, sans-serif; font-size: .75rem; letter-spacing: .1em; text-transform: uppercase; color: var(--orange); font-weight: 700; }
.drawer-title { margin: .4rem 3rem .6rem 0; font-family: 'Barlow Condensed', sans-serif; font-size: 2.2rem; font-weight: 700; text-transform: uppercase; line-height: 1.02; color: var(--blue); }
.drawer-status { margin: 0 0 1.1rem; }
.drawer-status .pink-tag { display: inline-block; white-space: normal; line-height: 1.5; }
.drawer-img { display: block; width: auto; max-width: 100%; max-height: 24rem; height: auto; margin: .2rem auto 0; border-radius: 2px; }
.drawer-caption { font-size: .8rem; color: rgba(30,30,30,.7); text-align: center; margin: .45rem auto 1.2rem; max-width: 32rem; line-height: 1.45; }
.rx-box { background: rgba(255,255,255,.7); border: 1px solid var(--rule); padding: 1rem 1.1rem; margin-bottom: 1.2rem; }
.rx-box p { margin: 0 0 .5rem; font-size: .95rem; line-height: 1.55; }
.rx-box p:last-child { margin-bottom: 0; }
.drawer-h { margin: 1.4rem 0 .6rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--blue); }
.mechanism-list { margin: 0; padding-left: 1.3rem; }
.mechanism-list li { font-size: .98rem; line-height: 1.65; margin-bottom: .7rem; }
.drawer-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin: 1.2rem 0; }
.drawer-links a { font-family: 'Inter Variable', Inter, sans-serif; font-weight: 600; font-size: .9rem; }
@media (max-width: 820px) {
  .cards { grid-template-columns: minmax(0, 1fr); }
  .drawer { width: 100%; border-left: 0; border-top: 6px solid var(--pink); }
}
</style>
