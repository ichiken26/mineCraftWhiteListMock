<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">生徒情報とMinecraft ID</p>
        <h1>生徒管理</h1>
      </div>
      <button class="button primary" type="button" @click="openCreate">生徒追加</button>
    </div>

    <div class="toolbar">
      <input v-model="query" class="input" type="search" placeholder="生徒名・Minecraft IDで検索" />
      <select v-model="classFilter" class="input">
        <option value="">すべてのクラス</option>
        <option v-for="classRoom in store.classes" :key="classRoom.id" :value="classRoom.id">{{ classRoom.name }}</option>
      </select>
      <select v-model="statusFilter" class="input">
        <option value="">すべての状態</option>
        <option value="pending">反映待ち</option>
        <option value="active">反映済み</option>
        <option value="removed">削除済み</option>
        <option value="error">エラー</option>
      </select>
    </div>

    <section v-if="showForm" class="panel form-panel">
      <div class="panel-header">
        <h2>{{ editingId ? '生徒編集' : '生徒追加' }}</h2>
        <button class="button ghost" type="button" @click="showForm = false">閉じる</button>
      </div>
      <form class="form-grid" @submit.prevent="submit">
        <label>生徒名<input v-model="form.displayName" class="input" required /></label>
        <label>Minecraft ID<input v-model="form.minecraftName" class="input" required /></label>
        <label>Edition
          <select v-model="form.edition" class="input">
            <option value="java">Java</option>
            <option value="bedrock">Bedrock</option>
          </select>
        </label>
        <label>所属クラス
          <select v-model="form.classId" class="input" required>
            <option v-for="classRoom in store.classes" :key="classRoom.id" :value="classRoom.id">{{ classRoom.name }}</option>
          </select>
        </label>
        <label>状態
          <select v-model="form.whitelistStatus" class="input">
            <option value="pending">反映待ち</option>
            <option value="active">反映済み</option>
            <option value="removed">削除済み</option>
            <option value="error">エラー</option>
          </select>
        </label>
        <label class="full">メモ<textarea v-model="form.note" class="input" rows="3" /></label>
        <div class="form-actions full">
          <button class="button primary" type="submit">保存</button>
          <button class="button secondary" type="button" @click="showForm = false">キャンセル</button>
        </div>
      </form>
    </section>

    <section class="panel">
      <table class="data-table">
        <thead>
          <tr>
            <th>生徒名</th>
            <th>Minecraft ID</th>
            <th>Edition</th>
            <th>所属クラス</th>
            <th>状態</th>
            <th>メモ</th>
            <th>更新日時</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in filteredStudents" :key="student.id">
            <td>{{ student.displayName }}</td>
            <td class="mono">{{ student.minecraftName }}</td>
            <td>{{ student.edition === 'java' ? 'Java' : 'Bedrock' }}</td>
            <td>{{ store.classNameById(student.classId) }}</td>
            <td><StatusBadge :status="student.whitelistStatus" /></td>
            <td>{{ student.note }}</td>
            <td>{{ formatDateTime(student.updatedAt) }}</td>
            <td class="actions">
              <button class="button small" type="button" @click="openEdit(student)">編集</button>
              <button class="button small" type="button" @click="markPending(student.id)">反映待ち</button>
              <button class="button danger small" type="button" @click="removeStudent(student.id)">削除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import StatusBadge from '../components/StatusBadge.vue'
import { useCmsStore } from '../stores/cmsStore'
import type { Student, StudentInput, WhitelistStatus } from '../types/cms'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()
const query = ref('')
const classFilter = ref('')
const statusFilter = ref<WhitelistStatus | ''>('')
const showForm = ref(false)
const editingId = ref<string | null>(null)

const emptyForm = (): StudentInput => ({
  displayName: '',
  minecraftName: '',
  edition: 'java',
  classId: store.classes[0]?.id ?? '',
  whitelistStatus: 'pending',
  note: '',
})

const form = reactive<StudentInput>(emptyForm())

const filteredStudents = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return store.students.filter((student) => {
    const matchesKeyword = !keyword || `${student.displayName} ${student.minecraftName}`.toLowerCase().includes(keyword)
    const matchesClass = !classFilter.value || student.classId === classFilter.value
    const matchesStatus = !statusFilter.value || student.whitelistStatus === statusFilter.value
    return matchesKeyword && matchesClass && matchesStatus
  })
})

const assignForm = (input: StudentInput) => Object.assign(form, input)
const openCreate = () => {
  editingId.value = null
  assignForm(emptyForm())
  showForm.value = true
}

const openEdit = (student: Student) => {
  editingId.value = student.id
  assignForm({
    displayName: student.displayName,
    minecraftName: student.minecraftName,
    edition: student.edition,
    classId: student.classId,
    whitelistStatus: student.whitelistStatus,
    note: student.note ?? '',
  })
  showForm.value = true
}

const submit = () => {
  if (editingId.value) {
    store.updateStudent(editingId.value, { ...form })
  } else {
    store.createStudent({ ...form })
  }
  showForm.value = false
}

const markPending = (id: string) => store.updateStudentWhitelistStatus(id, 'pending', 'ホワイトリスト反映待ちにしました')
const removeStudent = (id: string) => {
  if (confirm('この生徒を削除しますか？')) {
    store.deleteStudent(id)
  }
}
</script>
