<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">操作履歴</p>
        <h1>操作ログ</h1>
      </div>
    </div>

    <section class="panel">
      <table class="data-table">
        <thead>
          <tr>
            <th>操作者</th>
            <th>操作種別</th>
            <th>対象</th>
            <th>結果</th>
            <th>メッセージ</th>
            <th>実行日時</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="log in store.auditLogs" :key="log.id">
            <td>{{ log.actorName }}</td>
            <td>{{ actionLabel(log.action) }}</td>
            <td>{{ targetLabel(log.targetType) }} / {{ log.targetId }}</td>
            <td><StatusBadge :status="log.result === 'pending' ? 'pending' : log.result" /></td>
            <td>{{ log.message }}</td>
            <td>{{ formatDateTime(log.createdAt) }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</template>

<script setup lang="ts">
import StatusBadge from '../components/StatusBadge.vue'
import { useCmsStore } from '../stores/cmsStore'
import type { AuditLog } from '../types/cms'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()

const actionLabel = (action: AuditLog['action']) =>
  ({
    'student.create': '生徒追加',
    'student.update': '生徒編集',
    'student.delete': '生徒削除',
    'whitelist.apply': 'ホワイトリスト反映',
    'whitelist.remove': '削除済み変更',
    'whitelist.retry': '再実行',
  })[action]

const targetLabel = (targetType: AuditLog['targetType']) =>
  ({ student: '生徒', class: 'クラス', server: 'サーバー' })[targetType]
</script>
