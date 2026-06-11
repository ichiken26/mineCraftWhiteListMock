<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Minecraft授業サーバー</p>
        <h1>ダッシュボード</h1>
      </div>
      <button class="button secondary" type="button" @click="store.reset">モックデータに戻す</button>
    </div>

    <div class="metric-grid">
      <article v-for="metric in metrics" :key="metric.label" class="metric-card">
        <span>{{ metric.label }}</span>
        <strong>{{ metric.value }}</strong>
        <small>{{ metric.help }}</small>
      </article>
    </div>

    <div class="content-grid">
      <section class="panel">
        <div class="panel-header">
          <h2>最近の操作ログ</h2>
          <RouterLink to="/audit-logs">すべて見る</RouterLink>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>操作</th>
              <th>結果</th>
              <th>メッセージ</th>
              <th>日時</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="log in recentLogs" :key="log.id">
              <td>{{ actionLabel(log.action) }}</td>
              <td><StatusBadge :status="log.result === 'pending' ? 'pending' : log.result" /></td>
              <td>{{ log.message }}</td>
              <td>{{ formatDateTime(log.createdAt) }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>サーバー状態</h2>
          <RouterLink to="/server">詳細</RouterLink>
        </div>
        <dl class="detail-list">
          <div>
            <dt>サーバー名</dt>
            <dd>{{ store.serverStatus.name }}</dd>
          </div>
          <div>
            <dt>状態</dt>
            <dd><StatusBadge :status="store.serverStatus.status" /></dd>
          </div>
          <div>
            <dt>接続人数</dt>
            <dd>{{ store.serverStatus.currentPlayers }} / {{ store.serverStatus.maxPlayers }} 人</dd>
          </div>
          <div>
            <dt>ホスト先</dt>
            <dd>{{ store.serverStatus.hostProvider }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useCmsStore } from '../stores/cmsStore'
import type { AuditLog } from '../types/cms'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()

const metrics = computed(() => [
  { label: '登録生徒数', value: `${store.students.length}名`, help: 'localStorageで保持' },
  { label: 'クラス数', value: `${store.classes.length}件`, help: '授業単位で管理' },
  { label: '反映待ち', value: `${store.students.filter((student) => student.whitelistStatus === 'pending').length}件`, help: 'Minecraft反映待ち' },
  { label: '反映済み', value: `${store.students.filter((student) => student.whitelistStatus === 'active').length}件`, help: 'ホワイトリスト済み' },
  { label: 'エラー', value: `${store.students.filter((student) => student.whitelistStatus === 'error').length}件`, help: '再確認が必要' },
  { label: '接続人数', value: `${store.serverStatus.currentPlayers}人`, help: 'サーバー状態のダミー値' },
])

const recentLogs = computed(() => store.auditLogs.slice(0, 6))

const actionLabel = (action: AuditLog['action']) =>
  ({
    'student.create': '生徒追加',
    'student.update': '生徒編集',
    'student.delete': '生徒削除',
    'whitelist.apply': '反映',
    'whitelist.remove': '削除済み',
    'whitelist.retry': '再実行',
  })[action]
</script>
