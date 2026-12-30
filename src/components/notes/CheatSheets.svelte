<script lang="ts">
  import { CHEAT_SHEETS, type SheetSubject } from '../../data/cheat-sheets';

  let activeId = $state<SheetSubject>('physics');
  let query = $state('');

  const activeSheet = $derived(
    CHEAT_SHEETS.find((s) => s.id === activeId) ?? CHEAT_SHEETS[0],
  );

  const filteredCards = $derived.by(() => {
    const q = query.trim().toLowerCase();
    if (!q) return activeSheet.cards;
    return activeSheet.cards.filter((card) => {
      const hay = [
        card.title,
        card.badge ?? '',
        ...(card.items ?? []).flatMap((it) => [it.label, it.value, it.note ?? '']),
        ...(card.bullets ?? []),
        ...(card.table ? [...card.table.headers, ...card.table.rows.flat()] : []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  });

  function selectSubject(id: SheetSubject) {
    activeId = id;
    query = '';
    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('subject', id);
        history.replaceState(null, '', url.toString());
      } catch {
        /* ignore */
      }
    }
  }

  $effect(() => {
    if (typeof window === 'undefined') return;
    const param = new URLSearchParams(window.location.search).get('subject');
    if (param && CHEAT_SHEETS.some((s) => s.id === param)) {
      activeId = param as SheetSubject;
    }
  });
</script>

<div class="space-y-6">
  <!-- Subject Tabs + Controls -->
  <div class="print:hidden space-y-4">
    <div class="flex gap-2 overflow-x-auto pb-1">
      {#each CHEAT_SHEETS as sheet (sheet.id)}
        <button
          type="button"
          onclick={() => selectSubject(sheet.id)}
          class="shrink-0 rounded-xl border px-4 py-2.5 text-left transition-colors {activeId === sheet.id
            ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-500 dark:bg-indigo-500'
            : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700'}"
        >
          <span class="block text-sm font-bold leading-tight">{sheet.title}</span>
          <span class="block text-xs {activeId === sheet.id ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}">
            {sheet.code}
          </span>
        </button>
      {/each}
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <label class="relative min-w-0 flex-1">
        <span class="sr-only">Filter formulas and topics</span>
        <input
          type="text"
          bind:value={query}
          placeholder={`Filter ${activeSheet.title} (e.g. formula, test, table...)`}
          class="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
        />
      </label>
      {#if query}
        <button
          type="button"
          onclick={() => (query = '')}
          class="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Clear
        </button>
      {/if}
      <button
        type="button"
        onclick={() => window.print()}
        class="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
      >
        <span aria-hidden="true">🖨️</span>
        <span>Print Sheet</span>
      </button>
    </div>
  </div>

  <!-- Sheet Header -->
  <div class="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 print:border-0 print:p-0">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
        ICSE Class 10 · {activeSheet.title} Cheat Sheet
      </h2>
      <span class="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
        {activeSheet.code}
      </span>
    </div>
    <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{activeSheet.subtitle}</p>
  </div>

  <!-- Cards Grid -->
  {#if filteredCards.length === 0}
    <div class="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
      No cards match <strong>“{query}”</strong>. Try clearing your filter.
    </div>
  {:else}
    <div class="grid gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-3">
      {#each filteredCards as card (card.title)}
        <article class="min-w-0 break-inside-avoid rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 print:border-slate-300 print:p-3 print:shadow-none">
          <div class="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">{card.title}</h3>
            {#if card.badge}
              <span class="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {card.badge}
              </span>
            {/if}
          </div>

          {#if card.items?.length}
            <dl class="space-y-2">
              {#each card.items as item (item.label)}
                <div class="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/60 print:bg-slate-50">
                  <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <dt class="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.label}</dt>
                    <dd class="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300 sm:text-[13px]">
                      {item.value}
                    </dd>
                  </div>
                  {#if item.note}
                    <p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.note}</p>
                  {/if}
                </div>
              {/each}
            </dl>
          {/if}

          {#if card.table}
            <div class="mt-3 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table class="w-full border-collapse text-left text-xs">
                <thead class="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <tr>
                    {#each card.table.headers as h}
                      <th class="border-b border-slate-200 px-2.5 py-2 font-semibold dark:border-slate-700">{h}</th>
                    {/each}
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  {#each card.table.rows as row}
                    <tr>
                      {#each row as cell, ci}
                        <td class="px-2.5 py-1.5 {ci === 0 ? 'font-semibold text-slate-900 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'}">
                          {cell}
                        </td>
                      {/each}
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
          {/if}

          {#if card.bullets?.length}
            <ul class="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[13px]">
              {#each card.bullets as b}
                <li>{b}</li>
              {/each}
            </ul>
          {/if}
        </article>
      {/each}
    </div>
  {/if}
</div>
