import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { mockCmsService } from '../services/mockCmsService'
import type { ClassRoomInput, CmsState, StudentInput, WhitelistStatus } from '../types/cms'

export const useCmsStore = defineStore('cms', () => {
  const state = ref<CmsState>(mockCmsService.load())

  const students = computed(() => state.value.students)
  const classes = computed(() => state.value.classes)
  const auditLogs = computed(() => state.value.auditLogs)
  const serverStatus = computed(() => state.value.serverStatus)
  const lastWhitelistAppliedAt = computed(() => state.value.lastWhitelistAppliedAt)

  const classNameById = computed(() => {
    const map = new Map(classes.value.map((classRoom) => [classRoom.id, classRoom.name]))
    return (id: string) => map.get(id) ?? '未所属'
  })

  const studentCountByClassId = computed(() => {
    const counts = new Map<string, number>()
    students.value.forEach((student) => counts.set(student.classId, (counts.get(student.classId) ?? 0) + 1))
    return (id: string) => counts.get(id) ?? 0
  })

  const setState = (nextState: CmsState) => {
    state.value = nextState
  }

  const reset = () => setState(mockCmsService.reset())
  const createStudent = (input: StudentInput) => setState(mockCmsService.createStudent(input))
  const updateStudent = (id: string, input: StudentInput) => setState(mockCmsService.updateStudent(id, input))
  const deleteStudent = (id: string) => setState(mockCmsService.deleteStudent(id))
  const updateStudentWhitelistStatus = (id: string, status: WhitelistStatus, message?: string) =>
    setState(mockCmsService.updateStudentWhitelistStatus(id, status, message))
  const applyClassWhitelist = (classId: string) => setState(mockCmsService.applyClassWhitelist(classId))
  const createClass = (input: ClassRoomInput) => setState(mockCmsService.createClass(input))
  const updateClass = (id: string, input: ClassRoomInput) => setState(mockCmsService.updateClass(id, input))
  const deleteClass = (id: string) => setState(mockCmsService.deleteClass(id))

  return {
    state,
    students,
    classes,
    auditLogs,
    serverStatus,
    lastWhitelistAppliedAt,
    classNameById,
    studentCountByClassId,
    reset,
    createStudent,
    updateStudent,
    deleteStudent,
    updateStudentWhitelistStatus,
    applyClassWhitelist,
    createClass,
    updateClass,
    deleteClass,
  }
})
