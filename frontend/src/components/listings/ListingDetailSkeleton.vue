<template>
  <div class="mx-auto max-w-6xl" aria-busy="true" aria-label="Loading listing">
    <div class="mb-4 flex items-center gap-2">
      <div class="skeleton-block h-3 w-12" />
      <div class="skeleton-block h-3 w-2" />
      <div class="skeleton-block h-3 w-14" />
      <div class="skeleton-block h-3 w-2" />
      <div class="skeleton-block h-3 w-40" />
    </div>

    <div class="grid gap-8 lg:grid-cols-5">
      <div class="space-y-4 lg:col-span-3">
        <div class="skeleton-block aspect-[16/10] w-full rounded-2xl" />

        <div class="flex gap-2">
          <div v-for="n in 4" :key="n" class="skeleton-block h-16 w-24 shrink-0 rounded-lg" />
        </div>

        <div class="flex flex-wrap items-start justify-between gap-4 pt-2">
          <div class="min-w-0 flex-1 space-y-3">
            <div class="skeleton-block h-5 w-20 rounded-full" />
            <div class="skeleton-block h-9 w-3/4 max-w-md" />
            <div class="skeleton-block h-4 w-56" />
          </div>
          <div class="space-y-2 text-right">
            <div class="skeleton-block ml-auto h-9 w-32" />
            <div class="skeleton-block ml-auto h-3 w-20" />
          </div>
        </div>

        <div class="flex flex-wrap gap-3">
          <div v-for="n in 4" :key="n" class="skeleton-block h-4 w-16" />
        </div>

        <div class="flex flex-wrap gap-2">
          <div v-for="n in 5" :key="n" class="skeleton-block h-8 w-28 rounded-md" />
        </div>

        <div class="space-y-2 pt-2">
          <div class="skeleton-block h-4 w-full" />
          <div class="skeleton-block h-4 w-11/12" />
          <div class="skeleton-block h-4 w-[80%]" />
          <div class="skeleton-block h-4 w-2/3" />
        </div>

        <div class="skeleton-block h-64 w-full rounded-xl" />
      </div>

      <div class="lg:col-span-2">
        <div class="rounded-xl border border-border bg-card p-6 space-y-4">
          <div class="skeleton-block h-5 w-20" />
          <div class="skeleton-block h-4 w-40" />
          <div class="border-t border-border pt-4 space-y-3">
            <div class="skeleton-block h-4 w-28" />
            <div class="skeleton-block h-24 w-full rounded-md" />
            <div class="skeleton-block h-10 w-full rounded-md" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
