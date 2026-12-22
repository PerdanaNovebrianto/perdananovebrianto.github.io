<script setup>
defineProps({
  title: String,
  icon: Object,
  accent: String,
  barClass: String,
  groups: {
    type: Array,
    default: () => [],
  },
})

const accentTextClass = {
  primary: 'text-primary',
  'secondary-fixed': 'text-secondary-fixed',
  tertiary: 'text-tertiary',
  'on-surface-variant': 'text-on-surface-variant',
}

const levelWidthClass = {
  Daily: 'w-full',
  Familiar: 'w-2/3',
  Exploring: 'w-1/3',
}
</script>

<template>
  <div class="glass-panel animate-fade-in p-6 rounded-2xl h-full">
    <div class="flex items-center gap-3 mb-5">
      <div class="min-w-12 h-12 glass-panel rounded-full flex items-center justify-center shrink-0">
        <FontAwesomeIcon :icon="icon" class="text-2xl" :class="accentTextClass[accent]" />
      </div>
      <h3 class="font-headline-sm text-headline-sm leading-snug min-w-0">{{ title }}</h3>
    </div>
    <div class="space-y-5">
      <div v-for="group in groups" :key="group.label">
        <h4 class="mb-2 text-sm font-semibold text-label-caps leading-snug sky-copy-muted">
          {{ group.label }}
        </h4>
        <div class="space-y-3">
          <div v-for="skill in group.skills" :key="skill.name" class="space-y-1.5">
            <div class="flex justify-between items-baseline gap-3">
              <span class="min-w-0 text-body-sm leading-snug text-on-surface">{{ skill.name }}</span>
              <span class="shrink-0 text-label-caps leading-snug" :class="accentTextClass[accent]">{{ skill.level }}</span>
            </div>
            <div
              class="w-full bg-white/10 rounded-full h-1"
              role="img"
              :aria-label="`${skill.name}: ${skill.level}`"
            >
              <div
                class="h-full rounded-full"
                :class="[barClass, levelWidthClass[skill.level]]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
