<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">AWS EC2 Minecraft Server</p>
        <h1>サーバー状態</h1>
      </div>
      <StatusBadge :status="server.status" />
    </div>

    <div class="content-grid">
      <section class="panel">
        <h2>ダミー状態</h2>
        <dl class="detail-list">
          <div><dt>サーバー名</dt><dd>{{ server.name }}</dd></div>
          <div><dt>Edition</dt><dd>{{ server.edition === 'java' ? 'Java' : 'Bedrock' }}</dd></div>
          <div><dt>状態</dt><dd><StatusBadge :status="server.status" /></dd></div>
          <div><dt>現在接続人数</dt><dd>{{ server.currentPlayers }}人</dd></div>
          <div><dt>最大接続人数</dt><dd>{{ server.maxPlayers }}人</dd></div>
          <div><dt>最終確認日時</dt><dd>{{ formatDateTime(server.lastCheckedAt) }}</dd></div>
          <div><dt>ホスト先</dt><dd>{{ server.hostProvider }}</dd></div>
        </dl>
      </section>

      <section class="panel memo-panel">
        <h2>本番化時の想定</h2>
        <ul class="plain-list">
          <li>Firebase Authで管理者・講師ログインを実装予定</li>
          <li>Firestoreに生徒、クラス、操作ログを保存予定</li>
          <li>Cloud Run上のHono APIでEC2操作を実行予定</li>
          <li>AWS Systems Manager Run CommandでMinecraftサーバーに反映予定</li>
          <li>フロントエンドにはAWSキーやRCONパスワードを置かない</li>
        </ul>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useCmsStore } from '../stores/cmsStore'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()
const server = computed(() => store.serverStatus)
</script>
