export type MinecraftEdition = 'java' | 'bedrock'

export type WhitelistStatus = 'pending' | 'active' | 'removed' | 'error'

export type Student = {
  id: string
  displayName: string
  minecraftName: string
  edition: MinecraftEdition
  classId: string
  whitelistStatus: WhitelistStatus
  note?: string
  createdAt: string
  updatedAt: string
}

export type ClassRoom = {
  id: string
  name: string
  description?: string
  scheduleMemo?: string
  createdAt: string
  updatedAt: string
}

export type AuditLog = {
  id: string
  actorName: string
  action:
    | 'student.create'
    | 'student.update'
    | 'student.delete'
    | 'whitelist.apply'
    | 'whitelist.remove'
    | 'whitelist.retry'
  targetType: 'student' | 'class' | 'server'
  targetId: string
  result: 'success' | 'failed' | 'pending'
  message?: string
  createdAt: string
}

export type ServerStatus = {
  id: string
  name: string
  edition: MinecraftEdition
  status: 'online' | 'offline' | 'unknown'
  currentPlayers: number
  maxPlayers: number
  hostProvider: 'AWS EC2'
  lastCheckedAt: string
}

export type CmsState = {
  students: Student[]
  classes: ClassRoom[]
  auditLogs: AuditLog[]
  serverStatus: ServerStatus
  lastWhitelistAppliedAt?: string
}

export type StudentInput = Omit<Student, 'id' | 'createdAt' | 'updatedAt'>
export type ClassRoomInput = Omit<ClassRoom, 'id' | 'createdAt' | 'updatedAt'>
