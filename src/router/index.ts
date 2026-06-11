import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from '../pages/DashboardPage.vue'
import StudentsPage from '../pages/StudentsPage.vue'
import ClassesPage from '../pages/ClassesPage.vue'
import WhitelistPage from '../pages/WhitelistPage.vue'
import AuditLogsPage from '../pages/AuditLogsPage.vue'
import ServerStatusPage from '../pages/ServerStatusPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardPage },
    { path: '/students', name: 'students', component: StudentsPage },
    { path: '/classes', name: 'classes', component: ClassesPage },
    { path: '/whitelist', name: 'whitelist', component: WhitelistPage },
    { path: '/audit-logs', name: 'auditLogs', component: AuditLogsPage },
    { path: '/server', name: 'server', component: ServerStatusPage },
  ],
})
