# Minecraft授業用サーバー CMS 技術設計ドキュメント

## 1. このドキュメントの目的

このドキュメントは、Minecraftの授業用サーバーを運用するためのCMS構成を整理するものです。

現時点では **モック段階** とし、実際のAWS / Google Cloud / Firebase / Minecraftサーバー連携は行いません。  
まずは、非エンジニアの管理者・講師が使う画面イメージと操作フローを確認できるUIモックを作成します。

将来的には、AWS EC2上のMinecraftサーバーとGoogle Cloud / Firebase上のCMSを連携し、管理画面からホワイトリスト追加・削除・操作ログ確認などを行える構成へ拡張します。

---

## 2. 想定するサービス概要

### 2.1 目的

副業におけるMinecraft授業向けに、以下を実現するCMSを構築します。

- Minecraftサーバーの生徒管理
- 生徒のMinecraft ID管理
- クラス単位の管理
- ホワイトリスト追加・削除
- 管理者・講師による操作履歴の確認
- 将来的なAWS EC2上のMinecraftサーバーへの自動反映

### 2.2 利用者

主な利用者は以下です。

| 利用者 | 役割 |
|---|---|
| 管理者 | 全体設定、講師管理、サーバー設定管理 |
| 講師 | 生徒登録、クラス管理、ホワイトリスト反映 |
| 補助スタッフ | 生徒一覧や状態確認のみ |

初期モックでは、細かな権限制御は実装せず、将来的な拡張前提でUI上に概念だけ持たせます。

---

## 3. 現在のモック段階で作るもの

### 3.1 モックの目的

現段階では、本物のクラウド連携やMinecraftサーバー操作は行わず、CMSの画面構成・操作感・情報設計を確認できる状態を目指します。

### 3.2 モックで実装する範囲

- ダッシュボード
- 生徒一覧
- 生徒追加・編集・削除
- クラス一覧
- クラス作成・編集・削除
- ホワイトリスト状態の表示
- ホワイトリスト反映ボタン
- 操作ログ一覧
- サーバー状態表示のダミー
- モックデータによる画面遷移
- localStorageなどを使った簡易的な状態保持

### 3.3 モックで実装しないもの

- Firebase Authによる本物のログイン
- Firestoreへの保存
- Cloud Run API
- AWS Systems Manager連携
- EC2操作
- RCON操作
- Minecraftサーバーへの実際のホワイトリスト反映
- 本番用認可
- 決済
- 通知
- 本番監視

---

## 4. 将来的な全体構成

将来的には、以下の構成を想定します。

```txt
[管理者 / 講師]
   ↓
Firebase Hosting
Vue / Vite CMS Frontend
   ↓
Firebase Auth
   ↓
Firestore
   ↓
Cloud Run API
Hono + TypeScript Backend
   ↓
AWS Systems Manager Run Command
   ↓
AWS EC2
Minecraft Server
```

---

## 5. 技術スタック

### 5.1 フロントエンド

| 項目 | 採用候補 |
|---|---|
| Framework | Vue 3 |
| Build Tool | Vite |
| Language | TypeScript |
| Hosting | Firebase Hosting |
| Router | Vue Router |
| State | Pinia または Composition API + localStorage |
| UI | PrimeVue / Vuetify / shadcn-vue / 独自CSS |
| Auth | 将来的にFirebase Auth |
| DB接続 | 将来的にFirestore SDK |

### 5.2 バックエンド

| 項目 | 採用候補 |
|---|---|
| Framework | Hono |
| Language | TypeScript |
| Runtime | Node.js 22 |
| Deploy | Cloud Run |
| Auth | Firebase Admin SDK |
| DB | Firestore |
| AWS操作 | AWS SDK for JavaScript v3 |
| Validation | Zod |
| Logging | pino |
| Secret | Google Secret Manager |

### 5.3 Minecraftサーバー

| 項目 | 採用候補 |
|---|---|
| Hosting | AWS EC2 |
| Edition | Java版 Paperを第一候補 |
| Storage | EBS gp3 |
| Backup | S3 / EBS Snapshot |
| Operation | systemd |
| Remote Command | AWS Systems Manager Run Command |
| Whitelist Operation | RCONまたはEC2内スクリプト |

---

## 6. AWS EC2 と Cloud Run の役割分担

### 6.1 Minecraft本体

Minecraftサーバー本体は、24時間常駐・TCP/UDP接続・永続ストレージ・ワールドデータ保存が必要です。  
そのため、Cloud Runではなく **AWS EC2** のようなVM上に構築します。

### 6.2 CMS / API

CMSや管理APIは、Google Cloud / Firebase側に寄せます。

- 静的フロントエンド: Firebase Hosting
- 認証: Firebase Auth
- DB: Firestore
- サーバー操作API: Cloud Run
- EC2操作: AWS Systems Manager Run Command

この構成により、Minecraft本体はAWSで安定運用しつつ、管理画面はGoogle Cloud / Firebaseの開発しやすさを活用できます。

---

## 7. Java版 / 統合版の方針

### 7.1 第一候補

授業運営やPlugin利用、権限管理、ログ取得、トラブル対応のしやすさを重視し、第一候補は **Java版 Paperサーバー** とします。

### 7.2 Java版を選ぶ理由

- Pluginが豊富
- 権限管理がしやすい
- ログ取得・監査がしやすい
- WorldGuard、LuckPerms、CoreProtectなど授業運用に便利なPluginを使いやすい
- ホワイトリスト操作が比較的シンプル

### 7.3 統合版を検討するケース

以下の場合は、統合版またはGeyser/Floodgate構成を検討します。

- 生徒がiPadやSwitchを中心に利用する
- PCのJava版導入が難しい
- 端末の種類を広く許容したい

---

## 8. 主要画面

### 8.1 ダッシュボード

表示内容:

- 登録生徒数
- クラス数
- ホワイトリスト反映待ち件数
- 反映済み件数
- エラー件数
- サーバー状態
- 現在接続人数
- 最近の操作ログ

### 8.2 生徒管理

表示内容:

- 生徒名
- Minecraft ID
- Edition
- 所属クラス
- ホワイトリスト状態
- メモ
- 最終更新日時

操作:

- 生徒追加
- 生徒編集
- 生徒削除
- ホワイトリスト反映待ちにする
- 検索
- クラスで絞り込み
- 状態で絞り込み

### 8.3 クラス管理

表示内容:

- クラス名
- 説明
- 所属生徒数
- 授業日・メモ
- 作成日時
- 更新日時

操作:

- クラス作成
- クラス編集
- クラス削除
- クラス単位でホワイトリスト反映

### 8.4 ホワイトリスト管理

表示内容:

- 反映待ち生徒
- 反映済み生徒
- 削除済み生徒
- エラー生徒
- 最終反映日時
- 実行結果

操作:

- 選択した生徒を反映
- クラス単位で一括反映
- 削除対象を反映
- エラー再実行

### 8.5 操作ログ

表示内容:

- 操作者
- 操作内容
- 対象
- 結果
- メッセージ
- 実行日時

### 8.6 サーバー状態

表示内容:

- サーバー名
- Edition
- 状態
- 現在接続人数
- 最大接続人数
- 最終確認日時
- ホスト先
- 将来構成メモ

---

## 9. データモデル案

### 9.1 MinecraftEdition

```ts
export type MinecraftEdition = 'java' | 'bedrock'
```

### 9.2 WhitelistStatus

```ts
export type WhitelistStatus = 'pending' | 'active' | 'removed' | 'error'
```

### 9.3 Student

```ts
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
```

### 9.4 ClassRoom

```ts
export type ClassRoom = {
  id: string
  name: string
  description?: string
  scheduleMemo?: string
  createdAt: string
  updatedAt: string
}
```

### 9.5 AuditLog

```ts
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
```

### 9.6 ServerStatus

```ts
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

## 10. 将来的なFirestore設計案

```txt
organizations/{orgId}
  name
  createdAt
  updatedAt

organizations/{orgId}/classes/{classId}
  name
  description
  scheduleMemo
  createdAt
  updatedAt

organizations/{orgId}/students/{studentId}
  displayName
  minecraftName
  edition
  classId
  whitelistStatus
  note
  createdAt
  updatedAt

organizations/{orgId}/auditLogs/{logId}
  actorUid
  actorName
  action
  targetType
  targetId
  before
  after
  result
  message
  createdAt

organizations/{orgId}/servers/{serverId}
  name
  edition
  provider
  instanceId
  region
  status
  createdAt
  updatedAt
```

初期段階では単一組織のみを想定してもよいですが、将来的に複数の副業先・教室・案件を扱う可能性があるため、`organizations` を最初から持たせる設計も検討します。

---

## 11. 将来的なAPI設計案

Cloud Run上のHono APIとして、以下のエンドポイントを想定します。

```txt
GET  /api/health

POST /api/whitelist/apply
POST /api/whitelist/remove
GET  /api/commands/:commandId

GET  /api/server/status
POST /api/server/restart

GET  /api/students
POST /api/students
PATCH /api/students/:studentId
DELETE /api/students/:studentId

GET  /api/classes
POST /api/classes
PATCH /api/classes/:classId
DELETE /api/classes/:classId
```

ただし、MVPではFirestoreをフロントから直接利用し、Cloud Run APIはホワイトリスト反映などのサーバー操作系に限定してもよいです。

---

## 12. セキュリティ方針

### 12.1 フロントに置かないもの

以下は絶対にフロントエンドに置かない。

- AWS Access Key
- AWS Secret Access Key
- RCON Password
- Firebase Admin SDKの秘密鍵
- Minecraftサーバー操作用の秘密情報
- EC2操作ロジック

### 12.2 本番で必要な対策

- Firebase Authでログイン必須
- 管理者 / 講師 / 閲覧者の権限制御
- Firestore Security Rules
- Cloud Run側でFirebase ID Token検証
- Cloud Run側で管理者権限チェック
- AWS IAMの最小権限
- AWS Systems Managerの対象EC2制限
- 任意コマンド実行を禁止
- Minecraft IDのバリデーション
- 操作ログの保存
- エラー時の再実行設計
- バックアップと復旧手順

---

## 13. AWS EC2側の将来構成

### 13.1 EC2

- Ubuntu
- Java
- Paper Server
- systemdによる自動起動
- EBSにワールドデータ保存
- CloudWatch Agentによる監視
- SSM AgentによるRun Command対応

### 13.2 ホワイトリスト反映

将来的には、Cloud Run APIからAWS SSM Run Commandを実行し、EC2内の固定スクリプトを呼び出します。

例:

```bash
/opt/minecraft/scripts/whitelist-add.sh <minecraftName>
/opt/minecraft/scripts/whitelist-remove.sh <minecraftName>
```

Cloud Runから任意のshell文字列を作って実行するのではなく、EC2側の固定スクリプトに安全な引数だけを渡します。

---

## 14. モック実装時の方針

### 14.1 実装方針

- 本物のクラウド連携はしない
- AWS / Firebase / Cloud RunのSDKは原則使わない
- ダミーデータを用意する
- 操作した内容はlocalStorageに保存してもよい
- 「反映」ボタンを押したら、モック上で状態を更新する
- 操作ログもモックとして追加する
- 将来のAPI差し替えがしやすいように、サービス層を分ける

### 14.2 推奨ディレクトリ構成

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

## 15. 将来の拡張ロードマップ

### Phase 0: UIモック

- Vue 3 + Vite + TypeScriptでCMS画面を作る
- モックデータで一覧・追加・編集・削除を動かす
- ホワイトリスト反映も画面上だけで状態変更する
- localStorageで簡易的に状態保持する

### Phase 1: Firebase導入

- Firebase Authを導入
- Firestoreを導入
- 生徒・クラス・操作ログをFirestoreに保存
- Firestore Security Rulesを設定

### Phase 2: Cloud Run API導入

- Hono + TypeScriptでCloud Run APIを作る
- Firebase ID Tokenを検証
- 管理者権限を確認
- 操作ログをサーバー側で保存

### Phase 3: AWS EC2連携

- EC2にMinecraft Java版 Paper Serverを構築
- SSM Agentを設定
- Cloud RunからAWS SSM SendCommandを実行
- ホワイトリスト追加・削除を実サーバーに反映

### Phase 4: 運用機能追加

- サーバー状態確認
- エラー再実行
- 日次バックアップ
- サーバー再起動
- クラス単位の一括操作
- 複数サーバー管理
- 複数組織管理
- 権限ロール管理

---

## 16. 最終方針

初期モックでは、以下の方針で実装します。

```txt
Frontend: Vue 3 + Vite + TypeScript
Backend: なし
Data: mockData + localStorage
Hosting: 未定
Cloud連携: なし
```

将来的な本番構成は以下を想定します。

```txt
Frontend: Vue 3 + Vite + TypeScript
Hosting: Firebase Hosting
Auth: Firebase Auth
DB: Firestore
Backend: Hono + TypeScript on Cloud Run
Secret: Google Secret Manager
Minecraft Server: AWS EC2
EC2 Operation: AWS Systems Manager Run Command
Backup: S3 / EBS Snapshot
```

最初は「見た目と操作感」を作り、後から `mockCmsService` を `firestoreCmsService` や `cloudRunCmsService` に差し替えられるように設計します。
