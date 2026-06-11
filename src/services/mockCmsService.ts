import { initialCmsState } from '../data/mockData'
import type { AuditLog, ClassRoom, ClassRoomInput, CmsState, Student, StudentInput, WhitelistStatus } from '../types/cms'
import { nowIso } from '../utils/date'

const STORAGE_KEY = 'minecraft-classroom-cms-state'
const ACTOR_NAME = 'モック管理者'

const cloneState = (state: CmsState): CmsState => JSON.parse(JSON.stringify(state)) as CmsState

const createId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`

const readState = (): CmsState => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return cloneState(initialCmsState)
  }

  try {
    return { ...cloneState(initialCmsState), ...(JSON.parse(raw) as CmsState) }
  } catch {
    return cloneState(initialCmsState)
  }
}

const writeState = (state: CmsState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const createLog = (
  action: AuditLog['action'],
  targetType: AuditLog['targetType'],
  targetId: string,
  result: AuditLog['result'],
  message: string,
): AuditLog => ({
  id: createId('log'),
  actorName: ACTOR_NAME,
  action,
  targetType,
  targetId,
  result,
  message,
  createdAt: nowIso(),
})

const saveWithLog = (state: CmsState, log: AuditLog) => {
  state.auditLogs = [log, ...state.auditLogs]
  writeState(state)
  return cloneState(state)
}

export const mockCmsService = {
  load(): CmsState {
    const state = readState()
    writeState(state)
    return cloneState(state)
  },

  reset(): CmsState {
    const state = cloneState(initialCmsState)
    writeState(state)
    return state
  },

  createStudent(input: StudentInput): CmsState {
    const state = readState()
    const at = nowIso()
    const student: Student = { id: createId('stu'), ...input, createdAt: at, updatedAt: at }
    state.students = [student, ...state.students]
    return saveWithLog(state, createLog('student.create', 'student', student.id, 'success', `${student.displayName}を追加しました`))
  },

  updateStudent(id: string, input: StudentInput): CmsState {
    const state = readState()
    state.students = state.students.map((student) =>
      student.id === id ? { ...student, ...input, updatedAt: nowIso() } : student,
    )
    return saveWithLog(state, createLog('student.update', 'student', id, 'success', '生徒情報を更新しました'))
  },

  deleteStudent(id: string): CmsState {
    const state = readState()
    const student = state.students.find((item) => item.id === id)
    state.students = state.students.filter((item) => item.id !== id)
    return saveWithLog(state, createLog('student.delete', 'student', id, 'success', `${student?.displayName ?? '生徒'}を削除しました`))
  },

  updateStudentWhitelistStatus(id: string, status: WhitelistStatus, message?: string): CmsState {
    const state = readState()
    state.students = state.students.map((student) =>
      student.id === id ? { ...student, whitelistStatus: status, updatedAt: nowIso() } : student,
    )

    if (status === 'active') {
      state.lastWhitelistAppliedAt = nowIso()
    }

    const action: AuditLog['action'] =
      status === 'active' ? 'whitelist.apply' : status === 'removed' ? 'whitelist.remove' : 'whitelist.retry'
    const result: AuditLog['result'] = status === 'error' ? 'failed' : status === 'pending' ? 'pending' : 'success'
    return saveWithLog(state, createLog(action, 'student', id, result, message ?? 'ホワイトリスト状態を変更しました'))
  },

  applyClassWhitelist(classId: string): CmsState {
    const state = readState()
    const at = nowIso()
    let count = 0
    state.students = state.students.map((student) => {
      if (student.classId !== classId || student.whitelistStatus !== 'pending') {
        return student
      }
      count += 1
      return { ...student, whitelistStatus: 'active', updatedAt: at }
    })
    state.lastWhitelistAppliedAt = at
    return saveWithLog(state, createLog('whitelist.apply', 'class', classId, 'success', `クラス内の${count}名を反映済みにしました`))
  },

  createClass(input: ClassRoomInput): CmsState {
    const state = readState()
    const at = nowIso()
    const classRoom: ClassRoom = { id: createId('class'), ...input, createdAt: at, updatedAt: at }
    state.classes = [classRoom, ...state.classes]
    writeState(state)
    return cloneState(state)
  },

  updateClass(id: string, input: ClassRoomInput): CmsState {
    const state = readState()
    state.classes = state.classes.map((classRoom) =>
      classRoom.id === id ? { ...classRoom, ...input, updatedAt: nowIso() } : classRoom,
    )
    writeState(state)
    return cloneState(state)
  },

  deleteClass(id: string): CmsState {
    const state = readState()
    state.classes = state.classes.filter((classRoom) => classRoom.id !== id)
    state.students = state.students.map((student) =>
      student.classId === id ? { ...student, classId: '', updatedAt: nowIso() } : student,
    )
    writeState(state)
    return cloneState(state)
  },
}
