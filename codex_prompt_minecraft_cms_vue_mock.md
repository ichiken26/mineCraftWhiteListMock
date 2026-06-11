# Codex用プロンプト: Minecraft授業用サーバーCMSのVue UIモック作成

あなたはVue 3 / TypeScriptに精通したフロントエンドエンジニアです。

## 目的

Minecraft授業用サーバーを管理するためのCMSの **UIモック** を作成してください。

現段階ではモックであり、Firebase / Google Cloud / AWS / Minecraftサーバーとの実連携は行いません。  
ただし、将来的には以下の構成に拡張する予定です。

- フロントエンド: Vue 3 + Vite + TypeScript
- Hosting: Firebase Hosting
- Auth: Firebase Auth
- DB: Firestore
- Backend: Hono + TypeScript on Cloud Run
- Minecraft Server: AWS EC2
- EC2操作: AWS Systems Manager Run Command

今回実装するのは、上記の将来構成を意識した **管理画面のモック** です。

---

## 前提

既存プロジェクトがある場合は、その構成を大きく壊さずに実装してください。  
新規または自由に変更できる場合は、Vue 3 + Vite + TypeScript の構成を前提にしてください。

---

## 実装してほしい画面

以下の画面を作成してください。

1. ダッシュボード
2. 生徒管理
3. クラス管理
4. ホワイトリスト管理
5. 操作ログ
6. サーバー状態

Vue Routerが導入済み、または導入できる場合は、各画面をルーティングで切り替えてください。  
Vue Routerを使わない場合は、サイドバー選択によるstate切り替えでも構いません。

---

## 1. ダッシュボード

以下をカード形式で表示してください。

- 登録生徒数
- クラス数
- ホワイトリスト反映待ち件数
- ホワイトリスト反映済み件数
- エラー件数
- Minecraftサーバー状態
- 現在接続人数
- 最近の操作ログ

見た目は管理画面らしく、左サイドバー + メインコンテンツ構成にしてください。

---

## 2. 生徒管理

以下の機能をモックとして実装してください。

### 表示項目

- 生徒名
- Minecraft ID
- Edition
  - Java
  - Bedrock
- 所属クラス
- ホワイトリスト状態
  - pending
  - active
  - removed
  - error
- メモ
- 更新日時

### 操作

- 生徒追加
- 生徒編集
- 生徒削除
- ホワイトリスト反映待ちにする
- 検索
- クラスで絞り込み
- 状態で絞り込み

実際のAPI通信は行わず、モックデータとlocalStorageで状態を保持してください。

---

## 3. クラス管理

以下の機能をモックとして実装してください。

### 表示項目

- クラス名
- 説明
- 授業メモ
- 所属生徒数
- 作成日時
- 更新日時

### 操作

- クラス追加
- クラス編集
- クラス削除
- クラスごとの生徒数表示

---

## 4. ホワイトリスト管理

以下の機能をモックとして実装してください。

### 表示項目

- 反映待ちの生徒
- 反映済みの生徒
- 削除済みの生徒
- エラーの生徒
- 最終反映日時

### 操作

- 選択した生徒をホワイトリスト反映済みにする
- クラス単位で一括反映する
- エラー状態の生徒を再実行する
- 選択した生徒を削除済みにする

ボタンを押した際は、本物のAPIは呼ばず、モック上で状態を変更してください。  
同時に操作ログを追加してください。

---

## 5. 操作ログ

以下を一覧表示してください。

- 操作者
- 操作種別
- 対象
- 結果
- メッセージ
- 実行日時

生徒追加、編集、削除、ホワイトリスト反映、削除済み変更などの操作を行ったら、操作ログを追加してください。

---

## 6. サーバー状態

以下のダミー情報を表示してください。

- サーバー名
- Edition
- 状態
  - online
  - offline
  - unknown
- 現在接続人数
- 最大接続人数
- 最終確認日時
- ホスト先
  - AWS EC2
- 将来構成のメモ

この画面では、将来的にAWS EC2上のMinecraftサーバー状態をCloud Run API経由で取得する予定であることが分かるUIにしてください。

---

## 型定義

以下のような型を作成してください。

```ts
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
```

---

## 推奨ディレクトリ構成

既存プロジェクトの構成がある場合はそれに合わせてください。  
新規作成または大きく変更できる場合は、以下のような構成にしてください。

```txt
src/
  components/
    layout/
      AppLayout.vue
      Sidebar.vue
    dashboard/
    students/
    classes/
    whitelist/
    auditLogs/
    server/
  pages/
    DashboardPage.vue
    StudentsPage.vue
    ClassesPage.vue
    WhitelistPage.vue
    AuditLogsPage.vue
    ServerStatusPage.vue
  services/
    mockCmsService.ts
  data/
    mockData.ts
  types/
    cms.ts
  utils/
    date.ts
  router/
    index.ts
  stores/
    cmsStore.ts
  App.vue
  main.ts
```

---

## UI方針

- 管理画面らしい落ち着いたデザインにしてください
- 左サイドバー + メインコンテンツ構成にしてください
- 表形式を多用してください
- ステータスはバッジで表示してください
- pending / active / removed / error が視覚的に区別できるようにしてください
- フォームはモーダルまたは画面内フォームで実装してください
- 非エンジニアが見ても分かる日本語ラベルにしてください
- レスポンシブも最低限考慮してください

---

## 実装上の注意

- 本物のFirebase連携は実装しないでください
- 本物のAWS連携は実装しないでください
- 本物のCloud Run APIは呼ばないでください
- AWS Access KeyやSecretなどのダミー値も置かないでください
- RCONパスワードなども置かないでください
- すべてモックデータで動作させてください
- 状態保持にはlocalStorageを使って構いません
- 将来のAPI差し替えがしやすいように、データ操作は `mockCmsService.ts` に寄せてください
- 可能なら、状態管理はPiniaに寄せてください
- Piniaを入れない場合は、Composition APIで状態管理してください

---

## 将来拡張を意識した設計

以下の差し替えがしやすい構成にしてください。

```txt
現在:
Vue UI
  ↓
mockCmsService.ts
  ↓
mockData + localStorage

将来:
Vue UI
  ↓
firestoreCmsService.ts / cloudRunCmsService.ts
  ↓
Firebase Auth / Firestore / Cloud Run API
  ↓
AWS SSM
  ↓
AWS EC2 Minecraft Server
```

画面やコード上に、必要に応じて以下のような将来拡張メモを残してください。

- Firebase Authで管理者ログインを実装予定
- Firestoreに生徒・クラス・操作ログを保存予定
- Cloud Run上のHono APIでEC2操作を実行予定
- AWS Systems Manager Run CommandでMinecraftサーバーに反映予定
- フロントエンドにはAWSキーやRCONパスワードを絶対に置かない

---

## モックデータ例

以下のようなデータを用意してください。

- 生徒: 8〜12名程度
- クラス: 3〜4件程度
- 操作ログ: 8〜12件程度
- サーバー状態: 1件

Minecraft IDは実在ユーザーを避け、以下のような架空名にしてください。

- Steve_001
- Alex_002
- Builder_03
- RedstoneKid
- CraftLearner

---

## 完了条件

以下を満たしてください。

- `npm run dev` で画面が起動する
- TypeScriptエラーがない
- ダッシュボードが表示できる
- サイドバーから各画面に移動できる
- 生徒を追加・編集・削除できる
- クラスを追加・編集・削除できる
- ホワイトリスト状態をモック上で変更できる
- 操作ログが追加される
- localStorageで状態がある程度保持される
- 本物のFirebase / AWS / Cloud Run連携は一切行っていない

---

## 期待する実装スタイル

- Vue 3 Composition APIを使ってください
- TypeScriptを使ってください
- コンポーネントを適切に分割してください
- 1ファイルにすべて詰め込まないでください
- 日本語UIにしてください
- 非エンジニアの講師が使いやすい画面にしてください
- 将来のFirestore / Cloud Run連携に差し替えやすいよう、UIとデータ操作を分離してください

---

## 重要

この実装は本番ではなくUIモックです。  
ただし、将来的に本番化する前提で、データ構造・責務分離・セキュリティ意識が崩れないように実装してください。
