<template>
  <section class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">授業単位の管理</p>
        <h1>クラス管理</h1>
      </div>
      <button class="button primary" type="button" @click="openCreate">クラス追加</button>
    </div>

    <section v-if="showForm" class="panel form-panel">
      <div class="panel-header">
        <h2>{{ editingId ? 'クラス編集' : 'クラス追加' }}</h2>
        <button class="button ghost" type="button" @click="showForm = false">閉じる</button>
      </div>
      <form class="form-grid" @submit.prevent="submit">
        <label>クラス名<input v-model="form.name" class="input" required /></label>
        <label class="full">説明<textarea v-model="form.description" class="input" rows="3" /></label>
        <label class="full">授業メモ<textarea v-model="form.scheduleMemo" class="input" rows="3" /></label>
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
            <th>クラス名</th>
            <th>説明</th>
            <th>授業メモ</th>
            <th>所属生徒数</th>
            <th>作成日時</th>
            <th>更新日時</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="classRoom in store.classes" :key="classRoom.id">
            <td>{{ classRoom.name }}</td>
            <td>{{ classRoom.description }}</td>
            <td>{{ classRoom.scheduleMemo }}</td>
            <td>{{ store.studentCountByClassId(classRoom.id) }}名</td>
            <td>{{ formatDateTime(classRoom.createdAt) }}</td>
            <td>{{ formatDateTime(classRoom.updatedAt) }}</td>
            <td class="actions">
              <button class="button small" type="button" @click="openEdit(classRoom)">編集</button>
              <button class="button danger small" type="button" @click="deleteClass(classRoom.id)">削除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useCmsStore } from '../stores/cmsStore'
import type { ClassRoom, ClassRoomInput } from '../types/cms'
import { formatDateTime } from '../utils/date'

const store = useCmsStore()
const showForm = ref(false)
const editingId = ref<string | null>(null)

const emptyForm = (): ClassRoomInput => ({ name: '', description: '', scheduleMemo: '' })
const form = reactive<ClassRoomInput>(emptyForm())

const assignForm = (input: ClassRoomInput) => Object.assign(form, input)
const openCreate = () => {
  editingId.value = null
  assignForm(emptyForm())
  showForm.value = true
}

const openEdit = (classRoom: ClassRoom) => {
  editingId.value = classRoom.id
  assignForm({
    name: classRoom.name,
    description: classRoom.description ?? '',
    scheduleMemo: classRoom.scheduleMemo ?? '',
  })
  showForm.value = true
}

const submit = () => {
  if (editingId.value) {
    store.updateClass(editingId.value, { ...form })
  } else {
    store.createClass({ ...form })
  }
  showForm.value = false
}

const deleteClass = (id: string) => {
  if (confirm('このクラスを削除しますか？所属生徒は未所属になります。')) {
    store.deleteClass(id)
  }
}
</script>
