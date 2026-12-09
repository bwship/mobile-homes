<template>
  <div aria-busy="true" aria-label="Loading listing">
    <div class="mb-4 hidden items-center gap-2 px-4 md:flex md:px-0">
      <div class="skeleton-block h-3 w-12" />
      <div class="skeleton-block h-3 w-2" />
      <div class="skeleton-block h-3 w-14" />
      <div class="skeleton-block h-3 w-2" />
      <div class="skeleton-block h-3 w-40" />
    </div>

    <div class="grid gap-0 lg:grid-cols-5 lg:gap-8">
      <div class="lg:col-span-3 lg:space-y-4">
        <div class="skeleton-block listing-detail-hero w-full md:rounded-2xl" />

        <div class="flex gap-2 px-4 pt-3 md:px-0 lg:pt-0">
          <div v-for="n in 4" :key="n" class="skeleton-block h-14 w-20 shrink-0 rounded-lg md:h-16 md:w-24" />
        </div>

        <div class="space-y-4 px-4 pt-4 md:px-0">
          <div class="skeleton-block h-5 w-20 rounded-full" />
          <div class="skeleton-block h-9 w-3/4 max-w-md" />
          <div class="skeleton-block h-4 w-56" />
          <div class="skeleton-block h-9 w-32" />
          <div class="grid grid-cols-4 gap-2">
            <div v-for="n in 4" :key="n" class="skeleton-block h-16 rounded-xl" />
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div v-for="n in 4" :key="n" class="skeleton-block h-9 rounded-md" />
          </div>
          <div class="space-y-2 pt-2">
            <div class="skeleton-block h-4 w-full" />
            <div class="skeleton-block h-4 w-11/12" />
            <div class="skeleton-block h-4 w-[80%]" />
          </div>
          <div class="skeleton-block h-56 w-full rounded-xl" />
        </div>
      </div>

      <div class="hidden lg:col-span-2 lg:block">
        <div class="space-y-4 rounded-xl border border-border bg-card p-6">
          <div class="skeleton-block h-5 w-20" />
          <div class="skeleton-block h-4 w-40" />
          <div class="space-y-3 border-t border-border pt-4">
            <div class="skeleton-block h-4 w-28" />
            <div class="skeleton-block h-24 w-full rounded-md" />
            <div class="skeleton-block h-10 w-full rounded-md" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
