"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { DashboardView } from "./views/dashboard-view"
import { SubscriptionsView } from "./views/subscriptions-view"
import { AnalyticsView } from "./views/analytics-view"
import { AlertsView } from "./views/alerts-view"
import { SettingsView } from "./views/settings-view"
import { LoginView } from "./views/login-view"
import { RegisterView } from "./views/register-view"
import { PaymentView } from "./views/payment-view"

const views: Record<string, React.ComponentType<{ onViewChange?: (view: string) => void }>> = {
  dashboard: DashboardView,
  subscriptions: SubscriptionsView,
  analytics: AnalyticsView,
  alerts: AlertsView,
  settings: SettingsView,
  login: LoginView,
  register: RegisterView,
  payment: PaymentView,
}

export function Dashboard() {
  const [activeView, setActiveView] = useState("dashboard")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const CurrentView = views[activeView] || DashboardView

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeView={activeView} onViewChange={setActiveView} isOpen={isSidebarOpen} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onViewChange={setActiveView} onToggleSidebar={toggleSidebar} />
        
        <main className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              <CurrentView onViewChange={setActiveView} />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
