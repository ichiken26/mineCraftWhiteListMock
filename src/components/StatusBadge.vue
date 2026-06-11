<template>
  <span class="badge" :class="`badge-${variant}`">{{ label }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { WhitelistStatus } from '../types/cms'

const props = defineProps<{
  status: WhitelistStatus | 'online' | 'offline' | 'unknown' | 'success' | 'failed'
}>()

const labelMap: Record<typeof props.status, string> = {
  pending: '反映待ち',
  active: '反映済み',
  removed: '削除済み',
  error: 'エラー',
  online: 'オンライン',
  offline: 'オフライン',
  unknown: '不明',
  success: '成功',
  failed: '失敗',
}

const variant = computed(() => props.status)
const label = computed(() => labelMap[props.status])
</script>
