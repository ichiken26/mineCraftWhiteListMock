import type { AuditLog, ClassRoom, CmsState, ServerStatus, Student } from '../types/cms'

const base = '2026-06-10T09:00:00.000Z'

export const mockClasses: ClassRoom[] = [
  {
    id: 'class-redstone',
    name: 'レッドストーン基礎',
    description: '回路、信号、装置づくりを学ぶ初級クラス',
    scheduleMemo: '水曜 17:00 / 授業前にサーバー起動確認',
    createdAt: base,
    updatedAt: '2026-06-10T10:20:00.000Z',
  },
  {
    id: 'class-architecture',
    name: '建築デザイン',
    description: 'テーマに沿った建築と発表を行うクラス',
    scheduleMemo: '金曜 18:00 / ワールド保護範囲を確認',
    createdAt: base,
    updatedAt: '2026-06-10T10:30:00.000Z',
  },
  {
    id: 'class-survival',
    name: 'サバイバル協働',
    description: '役割分担とチーム制作を重視する実践クラス',
    scheduleMemo: '土曜 10:00 / 初回はルール説明を長めに',
    createdAt: base,
    updatedAt: '2026-06-10T11:00:00.000Z',
  },
  {
    id: 'class-programming',
    name: 'プログラミング入門',
    description: 'コマンドと簡単な自動化を体験するクラス',
    scheduleMemo: '日曜 14:00 / Java版環境の確認が必要',
    createdAt: base,
    updatedAt: '2026-06-10T11:10:00.000Z',
  },
]

export const mockStudents: Student[] = [
  { id: 'stu-001', displayName: '佐藤 はる', minecraftName: 'Steve_001', edition: 'java', classId: 'class-redstone', whitelistStatus: 'active', note: '初回参加済み', createdAt: base, updatedAt: '2026-06-10T12:00:00.000Z' },
  { id: 'stu-002', displayName: '田中 りく', minecraftName: 'Alex_002', edition: 'bedrock', classId: 'class-architecture', whitelistStatus: 'pending', note: '保護者確認待ち', createdAt: base, updatedAt: '2026-06-10T12:10:00.000Z' },
  { id: 'stu-003', displayName: '山本 みお', minecraftName: 'Builder_03', edition: 'java', classId: 'class-architecture', whitelistStatus: 'active', note: '建築発表が得意', createdAt: base, updatedAt: '2026-06-10T12:20:00.000Z' },
  { id: 'stu-004', displayName: '鈴木 けん', minecraftName: 'RedstoneKid', edition: 'java', classId: 'class-redstone', whitelistStatus: 'error', note: 'ID再確認', createdAt: base, updatedAt: '2026-06-10T12:30:00.000Z' },
  { id: 'stu-005', displayName: '高橋 あおい', minecraftName: 'CraftLearner', edition: 'bedrock', classId: 'class-survival', whitelistStatus: 'removed', note: '休会中', createdAt: base, updatedAt: '2026-06-10T12:40:00.000Z' },
  { id: 'stu-006', displayName: '伊藤 ゆい', minecraftName: 'CircuitStar', edition: 'java', classId: 'class-programming', whitelistStatus: 'pending', note: '次回から参加', createdAt: base, updatedAt: '2026-06-10T12:50:00.000Z' },
  { id: 'stu-007', displayName: '中村 そうた', minecraftName: 'BlockPilot', edition: 'java', classId: 'class-survival', whitelistStatus: 'active', note: '班長候補', createdAt: base, updatedAt: '2026-06-10T13:00:00.000Z' },
  { id: 'stu-008', displayName: '小林 まな', minecraftName: 'MineNote_08', edition: 'bedrock', classId: 'class-architecture', whitelistStatus: 'active', note: 'Switch利用予定', createdAt: base, updatedAt: '2026-06-10T13:10:00.000Z' },
  { id: 'stu-009', displayName: '加藤 なお', minecraftName: 'CommandBee', edition: 'java', classId: 'class-programming', whitelistStatus: 'pending', note: 'コマンド学習希望', createdAt: base, updatedAt: '2026-06-10T13:20:00.000Z' },
  { id: 'stu-010', displayName: '森 ひなた', minecraftName: 'SkyCrafter10', edition: 'java', classId: 'class-redstone', whitelistStatus: 'active', note: '装置づくりに関心あり', createdAt: base, updatedAt: '2026-06-10T13:30:00.000Z' },
]

export const mockAuditLogs: AuditLog[] = [
  { id: 'log-001', actorName: '講師 山田', action: 'student.create', targetType: 'student', targetId: 'stu-001', result: 'success', message: '生徒を登録しました', createdAt: '2026-06-10T12:00:00.000Z' },
  { id: 'log-002', actorName: '講師 山田', action: 'whitelist.apply', targetType: 'student', targetId: 'stu-001', result: 'success', message: 'ホワイトリスト反映済みにしました', createdAt: '2026-06-10T12:04:00.000Z' },
  { id: 'log-003', actorName: '管理者', action: 'student.update', targetType: 'student', targetId: 'stu-004', result: 'success', message: 'Minecraft ID確認メモを更新しました', createdAt: '2026-06-10T12:35:00.000Z' },
  { id: 'log-004', actorName: '講師 佐々木', action: 'whitelist.retry', targetType: 'student', targetId: 'stu-004', result: 'failed', message: 'ID形式の確認が必要です', createdAt: '2026-06-10T12:36:00.000Z' },
  { id: 'log-005', actorName: '講師 佐々木', action: 'student.create', targetType: 'student', targetId: 'stu-006', result: 'success', message: '次回参加の生徒を追加しました', createdAt: '2026-06-10T12:50:00.000Z' },
  { id: 'log-006', actorName: '管理者', action: 'whitelist.remove', targetType: 'student', targetId: 'stu-005', result: 'success', message: '休会に伴い削除済みにしました', createdAt: '2026-06-10T12:56:00.000Z' },
  { id: 'log-007', actorName: '講師 山田', action: 'whitelist.apply', targetType: 'student', targetId: 'stu-007', result: 'success', message: 'サバイバル協働クラスの生徒を反映しました', createdAt: '2026-06-10T13:05:00.000Z' },
  { id: 'log-008', actorName: '講師 佐々木', action: 'student.update', targetType: 'student', targetId: 'stu-008', result: 'success', message: '利用Editionを確認しました', createdAt: '2026-06-10T13:12:00.000Z' },
  { id: 'log-009', actorName: '講師 山田', action: 'student.create', targetType: 'student', targetId: 'stu-009', result: 'success', message: 'プログラミング入門に追加しました', createdAt: '2026-06-10T13:20:00.000Z' },
]

export const mockServerStatus: ServerStatus = {
  id: 'server-main',
  name: '授業用 Java Paper サーバー',
  edition: 'java',
  status: 'online',
  currentPlayers: 7,
  maxPlayers: 30,
  hostProvider: 'AWS EC2',
  lastCheckedAt: '2026-06-10T13:45:00.000Z',
}

export const initialCmsState: CmsState = {
  students: mockStudents,
  classes: mockClasses,
  auditLogs: mockAuditLogs,
  serverStatus: mockServerStatus,
  lastWhitelistAppliedAt: '2026-06-10T13:05:00.000Z',
}
