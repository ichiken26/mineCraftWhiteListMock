<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">Minecraftへの反映モック</p>
        <h1>ホワイトリスト管理</h1>
      </div>
      <div class="last-sync">最終反映: {{ lastApplied }}</div>
    </div>

    <div class="toolbar">
      <select v-model="bulkClassId" class="input">
        <option value="">一括反映するクラスを選択</option>
        <option v-for="classRoom in store.classes" :key="classRoom.id" :value="classRoom.id">{{ classRoom.name }}</option>
      </select>
      <button class="button primary" type="button" :disabled="!bulkClassId" @click="applyClass">クラス単位で一括反映</button>
    </div>

    <div class="status-columns">
      <section v-for="column in columns" :key="column.status" class="panel status-column">
        <div class="panel-header">
          <h2>{{ column.title }}</h2>
          <span class="count">{{ studentsByStatus(column.status).length }}名</span>
        </div>
        <div class="student-stack">
          <article v-for="student in studentsByStatus(column.status)" :key="student.id" class="student-card">
            <div>
              <strong>{{ student.displayName }}</strong>
              <span class="mono">{{ student.minecraftName }}</span>
            </div>
            <small>{{ store.classNameById(student.classId) }} / {{ student.edition === 'java' ? 'Java' : 'Bedrock' }}</small>
            <div class="card-actions">
              <button v-if="column.status !== 'active'" class="button small" type="button" @click="setStatus(student.id, 'active')">反映済み</button>
              <button v-if="column.status === 'error'" class="button small" type="button" @click="setStatus(student.id, 'pending')">再実行</button>
              <button v-if="column.status !== 'removed'" class="button danger small" type="button" @click="setStatus(student.id, 'removed')">削除済み</button>
            </div>
          </article>
          <p v-if="studentsByStatus(column.status).length === 0" class="empty-text">対象の生徒はいません。</p>
        </div>
      </section>
    </div>

    <section class="panel memo-panel">
      <h2>将来拡張メモ</h2>
      <p>本画面のボタンはAPIを呼ばず、localStorage上の状態だけを変更します。本番化時はCloud Run上のHono APIからAWS Systems Manager Run Commandを実行し、EC2内のMinecraftサーバーへ反映する想定です。</p>
      <p>フロントエンドにはAWSキーやRCONパスワードを絶対に置きません。</p>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCmsStore } from '../stores/cmsStore'
import type { WhitelistStatus } from '../types/cms'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()
const bulkClassId = ref('')

const columns: { status: WhitelistStatus; title: string }[] = [
  { status: 'pending', title: '反映待ちの生徒' },
  { status: 'active', title: '反映済みの生徒' },
  { status: 'removed', title: '削除済みの生徒' },
  { status: 'error', title: 'エラーの生徒' },
]

const lastApplied = computed(() => (store.lastWhitelistAppliedAt ? formatDateTime(store.lastWhitelistAppliedAt) : '未反映'))
const studentsByStatus = (status: WhitelistStatus) => store.students.filter((student) => student.whitelistStatus === status)
const setStatus = (id: string, status: WhitelistStatus) => {
  const message =
    status === 'active'
      ? '選択した生徒をホワイトリスト反映済みにしました'
      : status === 'removed'
        ? '選択した生徒を削除済みにしました'
        : 'エラー状態の生徒を再実行待ちにしました'
  store.updateStudentWhitelistStatus(id, status, message)
}

const applyClass = () => {
  if (bulkClassId.value) {
    store.applyClassWhitelist(bulkClassId.value)
  }
}
</script>
