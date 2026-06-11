<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">MC</div>
      <div>
        <strong>授業サーバーCMS</strong>
        <span>UIモック</span>
      </div>
    </div>

    <nav class="nav-list" aria-label="メインメニュー">
      <RouterLink v-for="item in items" :key="item.to" :to="item.to">
        <span class="nav-icon">{{ item.icon }}</span>
        {{ item.label }}
      </RouterLink>
    </nav>

    <div class="sidebar-note">
      <strong>将来構成</strong>
      <p>Firebase Auth、Firestore、Cloud Run API、AWS SSMに差し替え予定です。</p>
    </div>
  </aside>
</template>

<script setup lang="ts">
const items = [
  { to: '/', label: 'ダッシュボード', icon: '□' },
  { to: '/students', label: '生徒管理', icon: '◎' },
  { to: '/classes', label: 'クラス管理', icon: '▦' },
  { to: '/whitelist', label: 'ホワイトリスト', icon: '✓' },
  { to: '/audit-logs', label: '操作ログ', icon: '≡' },
  { to: '/server', label: 'サーバー状態', icon: '●' },
]
</script>
