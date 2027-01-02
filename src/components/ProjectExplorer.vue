<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { Project } from '../data/site';
import { stripInline } from '../lib/richText';
import InlineText from './InlineText.vue';

const props = defineProps<{ projects: Project[]; baseUrl: string }>();

const mounted = ref(false);
const selectedId = ref<string | null>(null);
const lastTrigger = ref<HTMLElement | null>(null);
const drawerRef = ref<HTMLElement | null>(null);

const selected = computed(() => props.projects.find((p) => p.id === selectedId.value) ?? null);

function imgSrc(path?: string) {
  if (!path) return undefined;
  return props.baseUrl + path.replace(/^\//, '');
}

function plainText(value: string | undefined) {
  return stripInline(value ?? '');
}

function openProject(id: string, trigger?: HTMLElement | null) {
  if (trigger) lastTrigger.value = trigger;
  selectedId.value = id;
  if (window.location.hash !== `#project-${id}`) {
    history.pushState(null, '', `#project-${id}`);
  }
}

function closeProject() {
  selectedId.value = null;
  if (window.location.hash.startsWith('#project-')) {
    history.pushState(null, '', '#projects');
  }
  lastTrigger.value?.focus();
}

function syncFromHash() {
  const m = window.location.hash.match(/^#project-(.+)$/);
  selectedId.value = m ? m[1] : null;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedId.value) closeProject();
}

function onOpenEvent(e: Event) {
  const id = (e as CustomEvent<string>).detail;
  if (id) openProject(id);
}

function onCloseSheets() {
  if (selectedId.value) selectedId.value = null;
}

watch(selectedId, (id) => {
  document.body.style.overflow = id ? 'hidden' : '';
  if (id) {
    requestAnimationFrame(() => drawerRef.value?.querySelector<HTMLElement>('[data-autofocus]')?.focus());
  }
});

onMounted(() => {
  mounted.value = true;
  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('open-project', onOpenEvent);
  window.addEventListener('close-sheets', onCloseSheets);
});

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', syncFromHash);
  window.removeEventListener('popstate', syncFromHash);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('open-project', onOpenEvent);
  window.removeEventListener('close-sheets', onCloseSheets);
  document.body.style.overflow = '';
});

const stageBadge: Record<string, string> = {
  complete: 'complete',
  'in-progress': 'in progress',
  planned: 'planned',
};
</script>

<template>
  <section id="projects" class="projects reveal" aria-labelledby="projects-title" style="scroll-margin-top: 5rem">
    <img class="side-protein right" :src="imgSrc('/images/vit1-6iu3.webp')" alt="" aria-hidden="true" loading="lazy" />
    <div class="section-head">
      <span class="chapter-word">chapter</span>
      <span class="chapter-num">03</span>
      <h2 id="projects-title" class="section-title">Projects</h2>
      <p class="section-sub">
        One substrate — a profile — diverging through methods into projects. Open any box for its
        mechanism sheet: inputs, transformation, outputs, and what is still planned.
      </p>
    </div>

    <!-- Diverging pathway (desktop) -->
    <div class="pathway-diagram" aria-hidden="true">
      <svg viewBox="0 0 960 184" fill="none" class="diagram-desktop">
        <defs>
          <marker id="pe-arrow-desktop" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto">
            <path class="arrow-head" d="M1 1.5 L11 6 L1 10.5 Z" fill="#1e1e1e"/>
          </marker>
        </defs>
        <text x="480" y="18" text-anchor="middle" fill="#0b4f8a" font-family="Inter, sans-serif" font-size="11" font-weight="600" letter-spacing="2">PROFILE</text>
        <path class="arrow-shaft" d="M480 27 L480 54" stroke="#1e1e1e" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="480" cy="58" r="4" fill="#1e1e1e"/>
        <path class="arrow-shaft" d="M478 60 C418 84, 312 108, 173 140" stroke="#1e1e1e" stroke-width="3.4" stroke-linecap="round" marker-end="url(#pe-arrow-desktop)"/>
        <path class="arrow-shaft" d="M480 64 L480 140" stroke="#1e1e1e" stroke-width="3.4" stroke-linecap="round" marker-end="url(#pe-arrow-desktop)"/>
        <path class="arrow-shaft" d="M482 60 C542 84, 648 108, 787 140" stroke="#1e1e1e" stroke-width="3.4" stroke-linecap="round" marker-end="url(#pe-arrow-desktop)"/>
        <g class="enzyme-label-group">
          <rect x="54" y="144" width="238" height="26" rx="4" fill="#fce0ec"/>
          <text x="173" y="161" text-anchor="middle" fill="#d94e8a" font-family="Inter, sans-serif" font-size="11.5" font-style="italic" font-weight="600">structural_modeling_kinase</text>
        </g>
        <g class="enzyme-label-group">
          <rect x="360" y="144" width="240" height="26" rx="4" fill="#fce0ec"/>
          <text x="480" y="161" text-anchor="middle" fill="#d94e8a" font-family="Inter, sans-serif" font-size="11.5" font-style="italic" font-weight="600">metabolic_flux_transferase</text>
        </g>
        <g class="enzyme-label-group">
          <rect x="654" y="144" width="266" height="26" rx="4" fill="#fce0ec"/>
          <text x="787" y="161" text-anchor="middle" fill="#d94e8a" font-family="Inter, sans-serif" font-size="11.5" font-style="italic" font-weight="600">admet_prioritization_transferase</text>
        </g>
      </svg>
      <svg viewBox="0 0 240 80" fill="none" class="diagram-mobile">
        <defs>
          <marker id="pe-arrow-mobile" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto">
            <path class="arrow-head" d="M1 1.5 L11 6 L1 10.5 Z" fill="#1e1e1e"/>
          </marker>
        </defs>
        <text x="120" y="10" text-anchor="middle" fill="#0b4f8a" font-family="Inter, sans-serif" font-size="10" font-weight="600" letter-spacing="2">PROFILE</text>
        <path class="arrow-shaft" d="M120 18 L120 48" stroke="#1e1e1e" stroke-width="3" stroke-linecap="round" marker-end="url(#pe-arrow-mobile)"/>
        <g class="enzyme-label-group">
          <rect x="54" y="54" width="132" height="22" rx="4" fill="#fce0ec"/>
          <text x="120" y="69" text-anchor="middle" fill="#d94e8a" font-family="Inter, sans-serif" font-size="10.5" font-style="italic" font-weight="600">branch_pathway</text>
        </g>
      </svg>
    </div>

    <div class="cards">
      <article
        v-for="p in projects"
        :key="p.id"
        class="card"
        :class="{ flagship: p.id === 'jatamansi-interactomics' }"
      >
        <div class="card-top">
          <div>
            <span class="card-fig">{{ p.figure }}</span>
            <h3 class="card-title"><InlineText :text="p.title" /></h3>
            <p class="card-category">{{ p.category }}</p>
          </div>
          <span v-if="p.id === 'jatamansi-interactomics'" class="pink-tag">flagship</span>
        </div>

        <p class="card-hook"><InlineText :text="p.hook" /></p>

        <div class="reaction-line">
          <span class="rx-label">input</span> <InlineText :text="p.input" />
        </div>
        <div class="reaction-line enzyme-line">
          <span class="pink-tag">{{ p.enzyme }}</span>
        </div>
        <div class="reaction-line">
          <span class="rx-label">output</span> <InlineText :text="p.output" />
        </div>

        <div class="card-tags">
          <span v-for="t in p.tags.slice(0, 5)" :key="t" class="tag"><InlineText :text="t" /></span>
        </div>

        <button
          type="button"
          class="open-btn"
          :data-project="p.id"
          @click="openProject(p.id, $event.currentTarget as HTMLElement)"
        >
          View mechanism sheet
          <span aria-hidden="true">→</span>
        </button>
      </article>
    </div>

    <!-- Mechanism sheet drawer -->
    <Teleport v-if="mounted" to="body">
      <div v-if="selected" class="overlay" role="presentation" @click.self="closeProject">
        <div
          ref="drawerRef"
          class="drawer"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`drawer-title-${selected.id}`"
        >
        <button type="button" class="close-btn" data-autofocus @click="closeProject" aria-label="Close mechanism sheet">✕</button>

        <p class="drawer-fig">{{ selected.figure }} · {{ selected.category }}</p>
        <h3 :id="`drawer-title-${selected.id}`" class="drawer-title"><InlineText :text="selected.title" /></h3>
        <p class="drawer-status"><span class="pink-tag"><InlineText :text="selected.status" /></span></p>

        <img v-if="selected.image" :src="imgSrc(selected.image)" :alt="plainText(selected.imageCaption || selected.title)" class="drawer-img" />
        <p v-if="selected.imageCaption" class="drawer-caption"><InlineText :text="selected.imageCaption" /></p>

        <div class="rx-box">
          <p><span class="rx-label">Input</span> <InlineText :text="selected.input" /></p>
          <p><span class="pink-tag">{{ selected.enzyme }}</span></p>
          <p><span class="rx-label">Output</span> <InlineText :text="selected.output" /></p>
        </div>

        <div v-if="selected.metrics" class="metrics">
          <div v-for="m in selected.metrics" :key="m.label">
            <span class="metric-value">{{ m.value }}</span>
            <span class="metric-label"><InlineText :text="m.label" /></span>
          </div>
        </div>

        <h4 class="drawer-h">Mechanism</h4>
        <ol class="mechanism-list">
          <li v-for="(para, i) in selected.mechanism" :key="i"><InlineText :text="para" /></li>
        </ol>

        <template v-if="selected.stages">
          <h4 class="drawer-h">Pipeline stages</h4>
          <ol class="stage-list">
            <li v-for="(s, i) in selected.stages" :key="s.label" class="stage" :data-status="s.status">
              <span class="stage-num">{{ i + 1 }}</span>
              <span class="stage-body">
                <span class="stage-label"><InlineText :text="s.label" /></span>
                <span class="stage-detail"><InlineText :text="s.detail" /></span>
              </span>
              <span class="stage-badge" :class="s.status">{{ stageBadge[s.status] }}</span>
              <span v-if="i < (selected.stages?.length ?? 0) - 1" class="stage-arrow" aria-hidden="true">↓</span>
            </li>
          </ol>
          <p v-if="selected.id === 'jatamansi-interactomics'" class="caveat">
            Stage 5 is in progress: GEO screening is complete (650 Series → 36 RNA-seq studies),
            but per-study DESeq2 and cross-study/network analysis have not been run yet.
            Stages 6–8 are planned: no target-prediction, network or docking results exist.
            ADMET outputs are model predictions, not measurements, and are not evidence of efficacy.
          </p>
          <p v-else class="caveat">
            Stages marked planned have no results yet — predictions are labelled as predictions until validated.
          </p>
        </template>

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
.projects { position: relative; max-width: 72rem; margin: 0 auto; padding: 1.5rem 1.5rem 3.5rem; }
.side-protein { position: absolute; top: 5rem; width: 10rem; height: auto; opacity: .45; pointer-events: none; user-select: none; z-index: 0; }
.side-protein.right { right: -2rem; }
.projects > * { position: relative; z-index: 1; }
@media (max-width: 1240px) { .side-protein { display: none; } }
.section-head { text-align: center; margin-bottom: 1rem; }
.chapter-word { font-family: 'Barlow Condensed', sans-serif; font-size: 1.3rem; color: var(--orange); text-transform: lowercase; margin-right: .4rem; }
.chapter-num { font-family: 'Barlow Condensed', sans-serif; font-size: 3.4rem; font-weight: 700; color: var(--orange); line-height: 1; vertical-align: -0.35rem; }
.section-title { margin: .2rem 0 .5rem; font-family: 'Barlow Condensed', sans-serif; font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; text-transform: uppercase; color: var(--blue); }
.section-sub { max-width: 40rem; margin: 0 auto; font-size: 1rem; line-height: 1.6; color: rgba(30,30,30,.82); }

.pathway-diagram { display: flex; justify-content: center; margin: .5rem 0 1.5rem; }
.diagram-desktop { width: 100%; max-width: 60rem; height: auto; overflow: visible; }
.diagram-mobile { display: none; width: 15rem; height: auto; }

.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.4rem; align-items: start; }
.card {
  background: rgba(255,255,255,.78);
  border: 1px solid var(--rule); border-top: 5px solid var(--blue);
  border-radius: 2px; box-shadow: 0 1px 3px rgba(30,30,30,.08);
  padding: 1.25rem 1.35rem;
}
.card.flagship { border-top-color: var(--pink); grid-column: span 2; }
.card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: .75rem; margin-bottom: .6rem; }
.card-fig { font-family: 'Barlow Condensed', sans-serif; font-size: .8rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--orange); }
.card-title { margin: .15rem 0 0; font-family: 'Barlow Condensed', sans-serif; font-size: 1.55rem; font-weight: 700; text-transform: uppercase; line-height: 1.05; color: var(--blue); }
.card.flagship .card-title { font-size: 1.9rem; }
.card-title :deep(em), .drawer-title :deep(em) { text-transform: none; }
.card-category { margin: .3rem 0 0; font-family: 'Inter Variable', Inter, sans-serif; font-size: .72rem; letter-spacing: .06em; text-transform: uppercase; color: rgba(30,30,30,.6); }
.card-hook { font-size: .96rem; line-height: 1.6; margin: 0 0 .9rem; }
.rx-label { font-family: 'Inter Variable', Inter, sans-serif; font-style: italic; font-weight: 600; font-size: .72rem; color: var(--blue); margin-right: .35rem; }
.reaction-line { font-size: .9rem; line-height: 1.5; margin: 0 0 .4rem; }
.enzyme-line { margin: .55rem 0 .55rem 1.2rem; }
.card-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin: .8rem 0 1rem; }
.open-btn {
  appearance: none; cursor: pointer;
  background: var(--blue); color: #fff; border: 0; border-radius: 2px;
  padding: .55rem 1rem; font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .78rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
}
.open-btn:hover { background: var(--blue-light); }

.overlay {
  position: fixed; inset: 0; z-index: 80;
  background: rgba(30,30,30,.55);
  display: flex; justify-content: flex-end;
}
.drawer {
  position: relative;
  width: min(42rem, 100%); height: 100%; overflow-y: auto;
  background: var(--cream);
  border-left: 6px solid var(--blue);
  padding: 2rem 2rem 3rem;
  box-shadow: -8px 0 24px rgba(30,30,30,.25);
}
.close-btn {
  position: absolute; top: 1rem; right: 1rem;
  width: 2.4rem; height: 2.4rem; border-radius: 999px;
  border: 1px solid var(--rule); background: #fff; cursor: pointer;
  font-size: 1rem; color: var(--blue);
}
.drawer-fig { margin: 0; font-family: 'Inter Variable', Inter, sans-serif; font-size: .75rem; letter-spacing: .1em; text-transform: uppercase; color: var(--orange); font-weight: 700; }
.drawer-title { margin: .4rem 3rem .6rem 0; font-family: 'Barlow Condensed', sans-serif; font-size: 2.4rem; font-weight: 700; text-transform: uppercase; line-height: 1.02; color: var(--blue); text-wrap: balance; overflow-wrap: break-word; }
.drawer-status { margin: 0 0 1.1rem; }
.drawer-status .pink-tag { display: inline-block; white-space: normal; line-height: 1.5; }
.drawer-img { display: block; width: auto; max-width: 100%; max-height: 24rem; height: auto; margin: .2rem auto 0; border-radius: 2px; }
.drawer-caption { font-size: .8rem; color: rgba(30,30,30,.7); text-align: center; margin: .45rem auto 1.2rem; max-width: 32rem; line-height: 1.45; }
.rx-box { background: rgba(255,255,255,.7); border: 1px solid var(--rule); padding: 1rem 1.1rem; margin-bottom: 1.2rem; }
.rx-box p { margin: 0 0 .5rem; font-size: .95rem; line-height: 1.55; }
.rx-box p:last-child { margin-bottom: 0; }
.metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.4rem; }
.metrics > div { border-top: 3px solid var(--pink); padding-top: .45rem; }
.metric-value { display: block; font-family: 'Barlow Condensed', sans-serif; font-size: 2rem; font-weight: 700; color: var(--blue); line-height: 1; }
.metric-label { display: block; margin-top: .25rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .72rem; color: rgba(30,30,30,.7); line-height: 1.4; }
.drawer-h { margin: 1.4rem 0 .6rem; font-family: 'Inter Variable', Inter, sans-serif; font-size: .78rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--blue); }
.mechanism-list { margin: 0; padding-left: 1.3rem; }
.mechanism-list li { font-size: .98rem; line-height: 1.65; margin-bottom: .7rem; }
.stage-list { list-style: none; margin: 0; padding: 0; }
.stage { position: relative; display: flex; align-items: flex-start; gap: .8rem; padding: .7rem .8rem; background: rgba(255,255,255,.65); border: 1px solid var(--rule); margin-bottom: 1.15rem; }
.stage[data-status='planned'] { opacity: .72; border-style: dashed; }
.stage-num { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1.3rem; color: var(--orange); line-height: 1; }
.stage-body { flex: 1; display: flex; flex-direction: column; }
.stage-label { font-weight: 700; font-size: .98rem; }
.stage-detail { font-size: .88rem; color: rgba(30,30,30,.75); line-height: 1.5; }
.stage-badge { font-family: 'Inter Variable', Inter, sans-serif; font-size: .68rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; padding: .2rem .5rem; border-radius: 3px; background: var(--blue-soft); color: var(--blue); white-space: nowrap; }
.stage-badge.complete { background: var(--green-soft); color: #33501a; }
.stage-badge.in-progress { background: var(--pink-soft); color: var(--pink-deep); }
.stage-badge.planned { background: #e8e2c8; color: rgba(30,30,30,.65); }
.stage-arrow { position: absolute; left: 1.55rem; bottom: -1.05rem; color: var(--charcoal); font-size: .85rem; }
.caveat { font-size: .85rem; font-style: italic; color: rgba(158,36,91,.9); line-height: 1.55; }
.drawer-tags { display: flex; flex-wrap: wrap; gap: .35rem; margin: 1.2rem 0; }
.drawer-links a { font-family: 'Inter Variable', Inter, sans-serif; font-weight: 600; font-size: .9rem; }

@media (max-width: 820px) {
  .cards { grid-template-columns: 1fr; }
  .card.flagship { grid-column: auto; }
  .diagram-desktop { display: none; }
  .diagram-mobile { display: block; }
  .drawer { width: 100%; border-left: 0; border-top: 6px solid var(--blue); }
  .metrics { grid-template-columns: 1fr 1fr 1fr; gap: .6rem; }
  .metric-value { font-size: 1.5rem; }
}
</style>
