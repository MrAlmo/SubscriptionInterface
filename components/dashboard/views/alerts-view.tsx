"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AlertTriangle, X } from "lucide-react"

interface Alert {
  id: number
  type: "high" | "warning"
  title: string
  time: string
  action: string
}

const initialAlerts: Alert[] = [
  { id: 1, type: "high", title: "High Priority Alert", time: "1 min ago", action: "Cancel now" },
  { id: 2, type: "high", title: "High Priority Alert", time: "1 min ago", action: "Cancel now" },
  { id: 3, type: "warning", title: "Warning Alert", time: "1 min ago", action: "Cancel now" },
  { id: 4, type: "warning", title: "Warning Alert", time: "1 min ago", action: "Cancel now" },
]

interface AlertsViewProps {
  onViewChange?: (view: string) => void
}

export function AlertsView({ onViewChange }: AlertsViewProps) {
  const [alerts, setAlerts] = useState(initialAlerts)

  const dismissAlert = (id: number) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Alerts</h2>
        <motion.button
          onClick={() => onViewChange?.("settings")}
          className="px-4 py-2 bg-cyan-600 text-white text-sm rounded-md"
          whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(6, 182, 212, 0.4)" }}
          whileTap={{ scale: 0.95 }}
        >
          Settings
        </motion.button>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {alerts.map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex items-center gap-4 p-4 rounded-lg border ${
                alert.type === "high"
                  ? "bg-red-500/10 border-red-500/30"
                  : "bg-yellow-500/10 border-yellow-500/30"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  alert.type === "high" ? "bg-red-500" : "bg-yellow-500"
                }`}
              >
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>

              <div className="flex-1">
                <h3 className="text-sm font-medium text-foreground">{alert.title}</h3>
                <p className="text-xs text-muted-foreground">{alert.time}</p>
              </div>

              <motion.button
                className={`px-4 py-2 text-sm rounded-md ${
                  alert.type === "high"
                    ? "bg-red-500 text-white"
                    : "bg-yellow-500 text-black"
                }`}
                whileHover={{ scale: 1.05, boxShadow: alert.type === "high" ? "0 4px 15px rgba(239, 68, 68, 0.4)" : "0 4px 15px rgba(234, 179, 8, 0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                {alert.action}
              </motion.button>

              <motion.button
                onClick={() => dismissAlert(alert.id)}
                className="p-2 hover:bg-muted rounded"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X className={`w-5 h-5 ${alert.type === "high" ? "text-red-400" : "text-yellow-400"}`} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>

        {alerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 text-muted-foreground"
          >
            <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No alerts at the moment</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
