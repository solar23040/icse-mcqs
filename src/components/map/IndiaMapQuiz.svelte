<script lang="ts">
  import {
    INDIA_OUTLINE_PATH,
    MAP_CATEGORIES,
    MAP_LOCATIONS,
    RIVER_PATHS,
    SRI_LANKA_PATH,
    type MapCategory,
    type MapLocation,
  } from '../../data/india-map';

  const BEST_KEY = 'icse_india_map_best_v1';

  const CATEGORY_COLORS: Record<Exclude<MapCategory, 'all'>, string> = {
    mountains: '#d97706', // amber
    rivers: '#2563eb', // blue
    coasts: '#059669', // emerald
    cities: '#dc2626', // red
  };

  let mode = $state<'quiz' | 'atlas'>('quiz');
  let category = $state<MapCategory>('all');
  let queue = $state<MapLocation[]>([]);
  let currentIdx = $state(0);
  let score = $state(0);
  let attempts = $state(0);
  let streak = $state(0);
  let bestAccuracy = $state<number | null>(null);
  let showHint = $state(false);
  let feedback = $state<{ ok: boolean; picked: MapLocation; target: MapLocation } | null>(null);
  let selectedAtlas = $state<MapLocation | null>(MAP_LOCATIONS[0]);
  let quizDone = $state(false);

  const visibleLocations = $derived(
    category === 'all'
      ? MAP_LOCATIONS
      : MAP_LOCATIONS.filter((l) => l.category === category),
  );

  const currentTarget = $derived(queue[currentIdx] ?? null);

  function shuffle<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(nextCat: MapCategory = category) {
    category = nextCat;
    const pool = nextCat === 'all'
      ? MAP_LOCATIONS
      : MAP_LOCATIONS.filter((l) => l.category === nextCat);
    queue = shuffle(pool);
    currentIdx = 0;
    score = 0;
    attempts = 0;
    streak = 0;
    showHint = false;
    feedback = null;
    quizDone = false;
  }

  function saveBest(pct: number) {
    if (typeof window === 'undefined') return;
    try {
      const prev = bestAccuracy ?? 0;
      if (pct > prev) {
        bestAccuracy = pct;
        localStorage.setItem(BEST_KEY, String(pct));
      }
    } catch {
      /* ignore */
    }
  }

  function handlePinClick(loc: MapLocation) {
    if (mode === 'atlas') {
      selectedAtlas = loc;
      return;
    }
    if (!currentTarget || feedback || quizDone) return;

    attempts += 1;
    const ok = loc.id === currentTarget.id;
    if (ok) {
      score += 1;
      streak += 1;
    } else {
      streak = 0;
    }
    feedback = { ok, picked: loc, target: currentTarget };
  }

  function nextQuestion() {
    if (currentIdx + 1 >= queue.length) {
      quizDone = true;
      const pct = queue.length ? Math.round((score / queue.length) * 100) : 0;
      saveBest(pct);
      return;
    }
    currentIdx += 1;
    showHint = false;
    feedback = null;
  }

  function pinFill(loc: MapLocation): string {
    if (mode === 'atlas') {
      return selectedAtlas?.id === loc.id ? '#4f46e5' : CATEGORY_COLORS[loc.category];
    }
    if (feedback) {
      if (loc.id === feedback.target.id) return '#10b981';
      if (loc.id === feedback.picked.id && !feedback.ok) return '#ef4444';
      return '#94a3b8';
    }
    return CATEGORY_COLORS[loc.category];
  }

  $effect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = Number(localStorage.getItem(BEST_KEY));
        if (!Number.isNaN(stored) && stored > 0) bestAccuracy = stored;
      } catch {
        /* ignore */
      }
    }
    startQuiz('all');
  });
</script>

<div class="space-y-5">
  <!-- Mode & Category Controls -->
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
      <button
        type="button"
        onclick={() => {
          mode = 'quiz';
          feedback = null;
        }}
        class="rounded-lg px-4 py-2 text-sm font-semibold transition-colors {mode === 'quiz'
          ? 'bg-indigo-600 text-white dark:bg-indigo-500'
          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
      >
        Quiz Mode
      </button>
      <button
        type="button"
        onclick={() => {
          mode = 'atlas';
          feedback = null;
          selectedAtlas = visibleLocations[0] ?? null;
        }}
        class="rounded-lg px-4 py-2 text-sm font-semibold transition-colors {mode === 'atlas'
          ? 'bg-indigo-600 text-white dark:bg-indigo-500'
          : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}"
      >
        Study Atlas
      </button>
    </div>

    <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
      <span class="rounded-lg bg-slate-100 px-3 py-1.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
        Score: {score} / {attempts}
      </span>
      <span class="rounded-lg bg-amber-50 px-3 py-1.5 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
        Streak: {streak}
      </span>
      {#if bestAccuracy !== null}
        <span class="rounded-lg bg-emerald-50 px-3 py-1.5 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          Best: {bestAccuracy}%
        </span>
      {/if}
    </div>
  </div>

  <!-- Category Pills -->
  <div class="flex gap-2 overflow-x-auto pb-1">
    {#each MAP_CATEGORIES as cat (cat.id)}
      <button
        type="button"
        onclick={() => {
          if (mode === 'quiz') {
            startQuiz(cat.id);
          } else {
            category = cat.id;
            const next = cat.id === 'all' ? MAP_LOCATIONS : MAP_LOCATIONS.filter((l) => l.category === cat.id);
            selectedAtlas = next[0] ?? null;
          }
        }}
        class="shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors {category === cat.id
          ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'}"
      >
        {cat.label}
      </button>
    {/each}
  </div>

  <!-- Main Grid: Map + Prompt/Info Panel -->
  <div class="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
    <!-- SVG Map Card -->
    <div class="rounded-3xl border border-slate-200 bg-sky-50/60 p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-4">
      <svg
        viewBox="0 0 500 560"
        class="mx-auto block h-auto w-full max-w-[460px] select-none"
        role="img"
        aria-label="Interactive map of India for ICSE Class 10 Geography practice"
      >
        <!-- Sea labels -->
        <text x="48" y="395" class="fill-sky-700/50 text-[11px] font-semibold uppercase tracking-widest dark:fill-sky-300/35">
          Arabian
        </text>
        <text x="58" y="410" class="fill-sky-700/50 text-[11px] font-semibold uppercase tracking-widest dark:fill-sky-300/35">
          Sea
        </text>
        <text x="310" y="390" class="fill-sky-700/50 text-[11px] font-semibold uppercase tracking-widest dark:fill-sky-300/35">
          Bay of
        </text>
        <text x="308" y="405" class="fill-sky-700/50 text-[11px] font-semibold uppercase tracking-widest dark:fill-sky-300/35">
          Bengal
        </text>

        <!-- India Landmass -->
        <path
          d={INDIA_OUTLINE_PATH}
          class="fill-amber-50 stroke-slate-500 dark:fill-slate-800 dark:stroke-slate-400"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <!-- Sri Lanka -->
        <path
          d={SRI_LANKA_PATH}
          class="fill-amber-50/80 stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-500"
          stroke-width="1.5"
        />

        <!-- Tropic of Cancer dashed guide -->
        <line
          x1="40"
          y1="252"
          x2="465"
          y2="252"
          stroke="#94a3b8"
          stroke-width="1"
          stroke-dasharray="5 5"
          opacity="0.55"
        />
        <text x="42" y="247" class="fill-slate-500 text-[9px] font-medium dark:fill-slate-400">
          23½° N
        </text>

        <!-- Simplified River Lines -->
        {#each RIVER_PATHS as river (river.id)}
          <path
            d={river.d}
            fill="none"
            class="stroke-blue-400/70 dark:stroke-sky-400/55"
            stroke-width="2"
            stroke-linecap="round"
          />
        {/each}

        <!-- Dashed connecting line when user picks wrong pin -->
        {#if feedback && !feedback.ok}
          <line
            x1={feedback.picked.x}
            y1={feedback.picked.y}
            x2={feedback.target.x}
            y2={feedback.target.y}
            stroke="#ef4444"
            stroke-width="2"
            stroke-dasharray="4 4"
          />
        {/if}

        <!-- Clickable Location Pins -->
        {#each visibleLocations as loc (loc.id)}
          {@const isSelected = mode === 'atlas' && selectedAtlas?.id === loc.id}
          {@const isTargetFeedback = feedback && loc.id === feedback.target.id}
          {@const isWrongFeedback = feedback && !feedback.ok && loc.id === feedback.picked.id}
          <g
            role="button"
            tabindex="0"
            aria-label={mode === 'atlas' ? loc.name : 'Map location pin'}
            class="cursor-pointer outline-none"
            onclick={() => handlePinClick(loc)}
            onkeydown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handlePinClick(loc);
              }
            }}
          >
            <!-- Large invisible mobile hit target -->
            <circle cx={loc.x} cy={loc.y} r="13" fill="transparent" />
            {#if isSelected || isTargetFeedback || isWrongFeedback}
              <circle
                cx={loc.x}
                cy={loc.y}
                r="11"
                fill="none"
                stroke={isWrongFeedback ? '#ef4444' : isTargetFeedback ? '#10b981' : '#4f46e5'}
                stroke-width="2.2"
                opacity="0.75"
              />
            {/if}
            <circle
              cx={loc.x}
              cy={loc.y}
              r={isSelected || isTargetFeedback ? 6.5 : 5}
              fill={pinFill(loc)}
              stroke="#ffffff"
              stroke-width="1.6"
            />
            {#if mode === 'atlas' && isSelected}
              <rect
                x={Math.min(Math.max(loc.x - 62, 6), 370)}
                y={loc.y - 28}
                width="124"
                height="18"
                rx="4"
                fill="#0f172a"
                opacity="0.92"
              />
              <text
                x={Math.min(Math.max(loc.x, 68), 432)}
                y={loc.y - 16}
                text-anchor="middle"
                fill="#ffffff"
                class="text-[9.5px] font-semibold"
              >
                {loc.name.length > 20 ? `${loc.name.slice(0, 19)}…` : loc.name}
              </text>
            {/if}
          </g>
        {/each}
      </svg>

      <!-- Color Legend -->
      <div class="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-400">
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-full" style="background:#d97706"></span> Mountains
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-full" style="background:#2563eb"></span> Rivers
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-full" style="background:#059669"></span> Coasts &amp; Plateaus
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2.5 w-2.5 rounded-full" style="background:#dc2626"></span> Cities &amp; Dams
        </span>
      </div>
    </div>

    <!-- Side Panel: Quiz Card or Atlas Card -->
    <div class="space-y-4">
      {#if mode === 'quiz'}
        {#if quizDone}
          <div class="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-500/40 dark:bg-emerald-950/30">
            <p class="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-300">Round Complete</p>
            <p class="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
              {score} / {queue.length}
            </p>
            <p class="mt-1 text-sm text-emerald-900/80 dark:text-emerald-200/80">
              {Math.round((score / Math.max(1, queue.length)) * 100)}% accuracy on India Map locations
            </p>
            <button
              type="button"
              onclick={() => startQuiz(category)}
              class="mt-5 inline-flex min-h-11 items-center rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Play Again ↻
            </button>
          </div>
        {:else if currentTarget}
          <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Question {currentIdx + 1} of {queue.length}
            </p>
            <h2 class="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Tap: {currentTarget.name}
            </h2>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Click the matching pin on the map of India.
            </p>

            <div class="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onclick={() => (showHint = !showHint)}
                class="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              <button
                type="button"
                onclick={() => startQuiz(category)}
                class="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Restart
              </button>
            </div>

            {#if showHint}
              <p class="mt-3 rounded-xl bg-amber-50 px-3.5 py-2.5 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                <strong>Hint:</strong> {currentTarget.hint}
              </p>
            {/if}

            {#if feedback}
              <div
                class="mt-4 rounded-2xl border p-4 text-sm {feedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-100'}"
              >
                <p class="font-bold">
                  {feedback.ok
                    ? `✓ Spot on! That is ${feedback.target.name}.`
                    : `✗ You tapped ${feedback.picked.name}. The green ring shows ${feedback.target.name}.`}
                </p>
                <p class="mt-1.5 leading-relaxed opacity-90">{feedback.target.fact}</p>
                <button
                  type="button"
                  onclick={nextQuestion}
                  class="mt-3 inline-flex min-h-10 items-center rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  {currentIdx + 1 >= queue.length ? 'See Results →' : 'Next Location →'}
                </button>
              </div>
            {/if}
          </div>
        {/if}
      {:else}
        <div class="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Study Atlas</p>
          {#if selectedAtlas}
            <h2 class="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">{selectedAtlas.name}</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{selectedAtlas.fact}</p>
            <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
              <strong>Location clue:</strong> {selectedAtlas.hint}
            </p>
          {:else}
            <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Tap any pin on the map to inspect its board exam fact.</p>
          {/if}

          <div class="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p class="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Jump to location ({visibleLocations.length})
            </p>
            <div class="flex max-h-60 flex-wrap gap-1.5 overflow-y-auto pr-1">
              {#each visibleLocations as loc (loc.id)}
                <button
                  type="button"
                  onclick={() => (selectedAtlas = loc)}
                  class="rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors {selectedAtlas?.id === loc.id
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}"
                >
                  {loc.name}
                </button>
              {/each}
            </div>
          </div>
        </div>
      {/if}

      <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
        <strong class="text-slate-800 dark:text-slate-200">ICSE 2027 Q2 Tip:</strong>
        Question 2 carries <strong>10 marks</strong> on the outline map of India (<strong>6 mark + 4 identify</strong>). Use the dashed <strong>Tropic of Cancer (23½° N)</strong> and the river guides to anchor ranges, plateaus, and ports fast.
      </div>
    </div>
  </div>
</div>
