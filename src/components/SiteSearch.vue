<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { SearchDoc, SearchResult, SearchTarget } from '../lib/search';
import { searchDocuments, tokenizeQuery } from '../lib/search';
import HighlightText from './HighlightText.vue';
import InlineText from './InlineText.vue';

const props = defineProps<{ docs: SearchDoc[] }>();

const suggestions = [
  { label: 'blue roses', query: 'blue roses' },
  { label: 'GLP-1R', query: 'GLP-1R' },
  { label: 'Jatamansi', query: 'Jatamansi' },
  { label: 'zebrafish', query: 'zebrafish' },
  { label: '*Trigonella*', query: 'Trigonella' },
  { label: '*E. coli*', query: 'E. coli' },
];
const desktopQuery = '(max-width: 1120px)';

const mounted = ref(false);
const query = ref('');
const panelOpen = ref(false);
const mobileOpen = ref(false);
const isMobile = ref(false);
const activeIndex = ref(0);

const desktopRoot = ref<HTMLElement | null>(null);
const desktopInput = ref<HTMLInputElement | null>(null);
const mobileTrigger = ref<HTMLButtonElement | null>(null);
const mobileInput = ref<HTMLInputElement | null>(null);
const panelRef = ref<HTMLElement | null>(null);
const popoverStyle = ref<Record<string, string>>({});

let mediaQuery: MediaQueryList | undefined;

const trimmedQuery = computed(() => query.value.trim());
const hasQuery = computed(() => trimmedQuery.value.length > 0);
const queryTokens = computed(() => tokenizeQuery(query.value));
const results = computed<SearchResult[]>(() =>
  hasQuery.value ? searchDocuments(props.docs, query.value, 8) : [],
);
const listboxExists = computed(() => hasQuery.value && results.value.length > 0);
const isPanelVisible = computed(() => (isMobile.value ? mobileOpen.value : panelOpen.value));
const listboxId = computed(() => (isMobile.value ? 'site-search-listbox-mobile' : 'site-search-listbox-desktop'));
const activeOptionId = computed(() =>
  listboxExists.value ? `site-search-option-${activeIndex.value}` : undefined,
);
const resultSummary = computed(() => {
  if (!hasQuery.value) return '';
  const count = results.value.length;
  if (count === 0) return `No matches for “${trimmedQuery.value}”`;
  return `${count} ${count === 1 ? 'match' : 'matches'} for “${trimmedQuery.value}”`;
});

watch(query, () => {
  activeIndex.value = 0;
});

watch(activeIndex, async (index) => {
  if (!isPanelVisible.value || !listboxExists.value) return;
  await nextTick();
  document.getElementById(`site-search-option-${index}`)?.scrollIntoView({ block: 'nearest' });
});

function updatePopoverPosition() {
  const root = desktopRoot.value;
  if (!root) return;
  const rect = root.getBoundingClientRect();
  const margin = 16;
  const width = Math.min(480, window.innerWidth - margin * 2);
  const left = Math.min(Math.max(margin, rect.right - width), window.innerWidth - width - margin);
  const top = Math.round(rect.bottom + 8);
  popoverStyle.value = {
    top: `${top}px`,
    left: `${Math.round(left)}px`,
    width: `${Math.round(width)}px`,
    maxHeight: `${Math.max(200, window.innerHeight - top - margin)}px`,
  };
}

function openDesktop() {
  if (isMobile.value || panelOpen.value) return;
  updatePopoverPosition();
  panelOpen.value = true;
}

function onQueryInput() {
  activeIndex.value = 0;
  if (isMobile.value) {
    if (!mobileOpen.value) {
      mobileOpen.value = true;
      document.body.classList.add('search-open');
    }
  } else {
    updatePopoverPosition();
    panelOpen.value = true;
  }
}

function openMobile() {
  isMobile.value = true;
  panelOpen.value = false;
  mobileOpen.value = true;
  document.body.classList.add('search-open');
  nextTick(() => mobileInput.value?.focus());
}

function closeMobile(restoreFocus = false) {
  mobileOpen.value = false;
  document.body.classList.remove('search-open');
  if (restoreFocus) nextTick(() => mobileTrigger.value?.focus());
}

function closeAll(restoreFocus = false) {
  const wasMobile = mobileOpen.value;
  panelOpen.value = false;
  mobileOpen.value = false;
  document.body.classList.remove('search-open');
  if (restoreFocus) {
    if (wasMobile || isMobile.value) nextTick(() => mobileTrigger.value?.focus());
    else desktopInput.value?.focus();
  }
}

function applySuggestion(term: string) {
  query.value = term;
  activeIndex.value = 0;
  if (!isMobile.value) {
    updatePopoverPosition();
    panelOpen.value = true;
  }
  nextTick(() => {
    (isMobile.value ? mobileInput.value : desktopInput.value)?.focus();
  });
}

function focusSearch() {
  if (isMobile.value) {
    openMobile();
    return;
  }
  desktopInput.value?.focus();
  desktopInput.value?.select();
  updatePopoverPosition();
  panelOpen.value = true;
}

function onInputKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    if (isMobile.value) closeMobile(true);
    else panelOpen.value = false;
    return;
  }

  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (!results.value.length) return;
    e.preventDefault();
    const delta = e.key === 'ArrowDown' ? 1 : -1;
    const count = results.value.length;
    activeIndex.value = (activeIndex.value + delta + count) % count;
    return;
  }

  if (e.key === 'Enter') {
    if (!results.value.length) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const result = results.value[activeIndex.value] ?? results.value[0];
    if (result) chooseResult(result.doc);
  }
}

function onPopoverKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    if (isMobile.value) closeMobile(true);
    else {
      panelOpen.value = false;
      desktopInput.value?.focus();
    }
    return;
  }

  if (e.key !== 'Tab' || !isMobile.value) return;
  const root = panelRef.value;
  if (!root) return;
  const focusable = Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function navigate(target: SearchTarget) {
  window.dispatchEvent(new CustomEvent('close-sheets'));

  requestAnimationFrame(() => {
    if (target.type === 'anchor') {
      const id = target.id;
      if (window.location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      const el = document.getElementById(id);
      if (!el) return;

      el.closest('.reveal')?.classList.add('in');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });

      if (id.startsWith('note-')) {
        el.classList.add('search-located');
        window.setTimeout(() => el.classList.remove('search-located'), 2200);
      }
      return;
    }

    if (target.type === 'project') {
      window.dispatchEvent(new CustomEvent('open-project', { detail: target.id }));
    } else if (target.type === 'course') {
      window.dispatchEvent(new CustomEvent('open-course', { detail: target.id }));
    } else {
      window.dispatchEvent(new CustomEvent('open-reaction', { detail: target.id }));
    }
  });
}

function chooseResult(doc: SearchDoc) {
  closeAll(false);
  navigate(doc.target);
}

function onDocumentPointerDown(e: PointerEvent) {
  if (!panelOpen.value || isMobile.value) return;
  const target = e.target as Node | null;
  if (!target) return;
  if (desktopRoot.value?.contains(target) || panelRef.value?.contains(target)) return;
  panelOpen.value = false;
}

function onDocumentFocusIn(e: FocusEvent) {
  if (!panelOpen.value || isMobile.value) return;
  const target = e.target as Node | null;
  if (!target) return;
  if (desktopRoot.value?.contains(target) || panelRef.value?.contains(target)) return;
  panelOpen.value = false;
}

function onGlobalKeydown(e: KeyboardEvent) {
  const target = e.target as HTMLElement | null;
  const typing =
    !!target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.tagName === 'SELECT' ||
      target.isContentEditable);

  if (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey) && !e.altKey) {
    e.preventDefault();
    focusSearch();
    return;
  }

  if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    focusSearch();
  }
}

function onMediaChange(e: MediaQueryListEvent) {
  isMobile.value = e.matches;
  panelOpen.value = false;
  if (!e.matches) {
    mobileOpen.value = false;
    document.body.classList.remove('search-open');
  } else if (mobileOpen.value) {
    nextTick(() => mobileInput.value?.focus());
  } else {
    document.body.classList.remove('search-open');
  }
}

function onResize() {
  if (panelOpen.value && !isMobile.value) updatePopoverPosition();
}

onMounted(() => {
  mediaQuery = window.matchMedia(desktopQuery);
  isMobile.value = mediaQuery.matches;
  mediaQuery.addEventListener('change', onMediaChange);
  window.addEventListener('keydown', onGlobalKeydown);
  window.addEventListener('resize', onResize);
  document.addEventListener('pointerdown', onDocumentPointerDown);
  document.addEventListener('focusin', onDocumentFocusIn);
  // Teleport only after hydration so the server HTML and client vdom match.
  mounted.value = true;
});

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', onMediaChange);
  window.removeEventListener('keydown', onGlobalKeydown);
  window.removeEventListener('resize', onResize);
  document.removeEventListener('pointerdown', onDocumentPointerDown);
  document.removeEventListener('focusin', onDocumentFocusIn);
  document.body.classList.remove('search-open');
});
</script>

<template>
  <div class="site-search">
    <div ref="desktopRoot" class="search-desktop">
      <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref="desktopInput"
        v-model="query"
        class="search-input"
        type="search"
        placeholder="Search portfolio…"
        aria-label="Search the portfolio"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        :aria-expanded="panelOpen && !isMobile"
        :aria-controls="panelOpen && listboxExists && !isMobile ? listboxId : undefined"
        :aria-activedescendant="panelOpen && !isMobile ? activeOptionId : undefined"
        autocomplete="off"
        autocapitalize="off"
        :spellcheck="false"
        enterkeyhint="search"
        @focus="openDesktop"
        @click="openDesktop"
        @input="onQueryInput"
        @keydown="onInputKeydown"
      />
      <kbd v-if="!panelOpen && !query" class="search-kbd" aria-hidden="true">/</kbd>
    </div>

    <button
      ref="mobileTrigger"
      type="button"
      class="search-mobile-trigger"
      aria-label="Search the portfolio"
      @click="openMobile"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    </button>

    <Teleport v-if="mounted" to="body">
      <div
        v-if="isPanelVisible"
        ref="panelRef"
        class="search-popover"
        :class="{ 'is-mobile': isMobile }"
        :style="isMobile ? undefined : popoverStyle"
        @keydown="onPopoverKeydown"
      >
        <div v-if="isMobile" class="mobile-search-head">
          <svg class="mobile-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref="mobileInput"
            v-model="query"
            class="mobile-input"
            type="search"
            placeholder="Search the portfolio…"
            aria-label="Search the portfolio"
            role="combobox"
            aria-autocomplete="list"
            aria-haspopup="listbox"
            :aria-expanded="mobileOpen"
            :aria-controls="listboxExists ? listboxId : undefined"
            :aria-activedescendant="activeOptionId"
            autocomplete="off"
            autocapitalize="off"
            :spellcheck="false"
            enterkeyhint="search"
            @input="onQueryInput"
            @keydown="onInputKeydown"
          />
          <button type="button" class="mobile-close" aria-label="Close search" @click="closeMobile(true)">✕</button>
        </div>

        <div class="search-panel-body">
          <template v-if="!hasQuery">
            <p class="search-kicker">Try a search</p>
            <div class="search-chips">
              <button
                v-for="suggestion in suggestions"
                :key="suggestion.query"
                type="button"
                class="search-chip"
                @mousedown.prevent
                @click="applySuggestion(suggestion.query)"
              >
                <InlineText :text="suggestion.label" />
              </button>
            </div>
            <p class="search-note">
              Searches projects, coursework, presentations, awards, bench notes and profile details.
            </p>
          </template>

          <template v-else-if="results.length">
            <p class="search-summary" aria-live="polite">{{ resultSummary }}</p>
            <ul :id="listboxId" class="search-results" role="listbox" aria-label="Search results">
              <li
                v-for="(result, index) in results"
                :id="`site-search-option-${index}`"
                :key="result.doc.id"
                class="search-result"
                :class="{ active: index === activeIndex }"
                role="option"
                :aria-selected="index === activeIndex"
                @mouseenter="activeIndex = index"
                @mousedown.prevent
                @click="chooseResult(result.doc)"
              >
                <span class="result-top">
                  <span class="result-kind">{{ result.doc.kindLabel }}</span>
                  <span class="result-meta">{{ result.doc.meta }}</span>
                </span>
                <span class="result-title">
                  <HighlightText
                    :text="result.doc.titleMarkup ?? result.doc.title"
                    :tokens="queryTokens"
                    markup
                  />
                </span>
                <span class="result-excerpt">
                  <HighlightText :text="result.excerpt" :tokens="queryTokens" markup />
                </span>
              </li>
            </ul>
            <p v-if="isMobile" class="search-tip">Tap a result to open its details.</p>
          </template>

          <template v-else>
            <div class="search-empty" aria-live="polite">
              <p class="empty-title">No matches for “{{ trimmedQuery }}”</p>
              <p class="empty-text">
                Try a broader term, or one of these:
                <button type="button" class="inline-suggestion" @mousedown.prevent @click="applySuggestion('blue roses')">blue roses</button>,
                <button type="button" class="inline-suggestion" @mousedown.prevent @click="applySuggestion('GLP-1R')">GLP-1R</button>.
              </p>
            </div>
          </template>
        </div>

        <p v-if="!isMobile && hasQuery && results.length" class="search-keyhint" aria-hidden="true">
          <kbd>↑</kbd><kbd>↓</kbd> browse <span>·</span> <kbd>Enter</kbd> open <span>·</span> <kbd>Esc</kbd> close
        </p>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
:global(body.search-open) { overflow: hidden; }

.site-search { display: flex; align-items: center; }

.search-desktop {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  width: 11.75rem;
  height: 2rem;
  border: 1px solid rgba(255, 255, 255, .38);
  border-radius: 2px;
  background: rgba(255, 255, 255, .12);
  color: #fff;
  transition: background-color .15s ease, border-color .15s ease, color .15s ease;
}
.search-desktop:focus-within {
  background: #fff;
  border-color: #fff;
  color: var(--blue);
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
.search-icon { flex: 0 0 auto; width: 1rem; height: 1rem; margin-left: .55rem; }
.search-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .78rem;
  padding: 0 .3rem 0 .4rem;
}
.search-input::placeholder { color: rgba(255, 255, 255, .74); }
.search-desktop:focus-within .search-input::placeholder { color: rgba(30, 30, 30, .5); }
.search-input::-webkit-search-cancel-button,
.mobile-input::-webkit-search-cancel-button { -webkit-appearance: none; appearance: none; }
.search-kbd {
  flex: 0 0 auto;
  margin-right: .4rem;
  padding: .02rem .3rem .08rem;
  border: 1px solid rgba(255, 255, 255, .42);
  border-radius: 3px;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .62rem;
  line-height: 1.2;
  color: rgba(255, 255, 255, .85);
}

.search-mobile-trigger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, .38);
  border-radius: 2px;
  background: rgba(255, 255, 255, .12);
  color: #fff;
  cursor: pointer;
}
.search-mobile-trigger:hover { background: rgba(255, 255, 255, .22); }
.search-mobile-trigger svg { width: 1.05rem; height: 1.05rem; }

.search-popover {
  position: fixed;
  z-index: 90;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--cream);
  color: var(--charcoal);
  border: 2px solid var(--blue);
  border-top: 5px solid var(--blue);
  border-radius: 2px;
  box-shadow: 0 18px 48px rgba(30, 30, 30, .28);
  font-family: 'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif;
}
.search-popover.is-mobile {
  inset: 0;
  z-index: 95;
  display: flex;
  flex-direction: column;
  width: auto;
  max-height: none;
  height: 100dvh;
  overflow: hidden;
  border: 0;
  border-top: 6px solid var(--blue);
  border-radius: 0;
  box-shadow: none;
}
.mobile-search-head {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: .55rem;
  padding: .8rem 1rem;
  padding-top: max(.8rem, env(safe-area-inset-top));
  border-bottom: 2px solid var(--blue);
  background: #fff;
  color: var(--blue);
}
.mobile-search-icon { flex: 0 0 auto; width: 1.1rem; height: 1.1rem; }
.mobile-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--charcoal);
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: 1rem;
  padding: .3rem 0;
}
.mobile-input::placeholder { color: rgba(30, 30, 30, .5); }
.mobile-close {
  flex: 0 0 auto;
  width: 2rem;
  height: 2rem;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: var(--cream);
  color: var(--blue);
  cursor: pointer;
  font-size: .85rem;
}

.search-panel-body { padding: .85rem; overflow-y: auto; }
.is-mobile .search-panel-body { flex: 1; padding: 1rem; }
.search-kicker {
  margin: 0 0 .55rem;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .11em;
  text-transform: uppercase;
  color: var(--orange);
}
.search-chips { display: flex; flex-wrap: wrap; gap: .35rem; margin-bottom: .7rem; }
.search-chip {
  cursor: pointer;
  padding: .32rem .7rem;
  border: 1px solid rgba(11, 79, 138, .35);
  border-radius: 999px;
  background: rgba(255, 255, 255, .7);
  color: var(--blue);
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .78rem;
  font-weight: 600;
}
.search-chip:hover { background: var(--blue); color: #fff; }
.search-note { margin: 0; font-size: .84rem; line-height: 1.45; color: rgba(30, 30, 30, .68); }

.search-summary {
  margin: 0 0 .55rem;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .68rem;
  font-weight: 600;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: rgba(30, 30, 30, .58);
}
.search-results { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .35rem; }
.search-result {
  display: block;
  padding: .62rem .72rem;
  border: 1px solid transparent;
  border-left: 3px solid var(--rule);
  border-radius: 2px;
  background: rgba(255, 255, 255, .55);
  cursor: pointer;
}
.search-result.active,
.search-result:hover { border-color: rgba(11, 79, 138, .35); border-left-color: var(--pink); background: #fff; }
.result-top { display: flex; align-items: baseline; gap: .5rem; margin-bottom: .18rem; min-width: 0; }
.result-kind {
  flex: 0 0 auto;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .62rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--orange);
}
.result-meta {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .66rem;
  color: rgba(30, 30, 30, .55);
}
.result-title {
  display: block;
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.12;
  text-transform: uppercase;
  color: var(--blue);
}
.result-title :deep(em) { text-transform: none; }
.result-excerpt {
  display: block;
  margin-top: .25rem;
  font-size: .85rem;
  line-height: 1.45;
  color: rgba(30, 30, 30, .82);
}
.search-empty { padding: .25rem .1rem .45rem; }
.empty-title { margin: 0 0 .35rem; font-size: .98rem; font-weight: 600; color: var(--blue); }
.empty-text { margin: 0; font-size: .86rem; line-height: 1.5; color: rgba(30, 30, 30, .72); }
.inline-suggestion {
  appearance: none;
  border: 0;
  background: none;
  padding: 0;
  cursor: pointer;
  color: var(--blue);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.inline-suggestion:hover { color: var(--pink-deep); }
.search-tip {
  margin: .75rem 0 0;
  text-align: center;
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .7rem;
  letter-spacing: .04em;
  text-transform: uppercase;
  color: rgba(30, 30, 30, .5);
}
.search-keyhint {
  margin: 0;
  padding: .55rem .85rem .65rem;
  border-top: 1px solid rgba(201, 192, 158, .7);
  font-family: 'Inter Variable', Inter, sans-serif;
  font-size: .66rem;
  color: rgba(30, 30, 30, .52);
}
.search-keyhint kbd {
  display: inline-block;
  margin: 0 .1rem;
  padding: .02rem .28rem;
  border: 1px solid rgba(30, 30, 30, .22);
  border-radius: 3px;
  background: rgba(255, 255, 255, .65);
  font-family: inherit;
  font-size: .64rem;
  color: rgba(30, 30, 30, .7);
}

@media (max-width: 1120px) {
  .search-desktop { display: none; }
  .search-mobile-trigger { display: inline-flex; }
}
</style>
