"use client"

import { motion } from "framer-motion"
import {
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ResponsiveContainer,
  Treemap,
} from "recharts"
import { Pause, RotateCcw, AlertCircle } from "lucide-react"

const pieData = [
  { name: "Netflix", value: 30, color: "#EF4444" },
  { name: "Amazon", value: 20, color: "#3B82F6" },
  { name: "YouTube", value: 18, color: "#22C55E" },
  { name: "iCloud", value: 15, color: "#A855F7" },
  { name: "Spotify", value: 17, color: "#06B6D4" },
]

const areaData = [
  { month: "Jan", value: 100 },
  { month: "Feb", value: 120 },
  { month: "Mar", value: 90 },
  { month: "Apr", value: 140 },
  { month: "May", value: 130 },
  { month: "Jun", value: 160 },
]

const treemapData = [
  { name: "Netflix", size: 40, fill: "#EF4444" },
  { name: "Amazon", size: 30, fill: "#F97316" },
  { name: "YouTube", size: 25, fill: "#EAB308" },
  { name: "iCloud", size: 20, fill: "#22C55E" },
  { name: "Spotify", size: 18, fill: "#06B6D4" },
  { name: "Other", size: 12, fill: "#8B5CF6" },
]

export function DashboardView() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-foreground">The Hub</h2>

      {/* Top Section - Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-card rounded-lg border border-border p-6"
        >
          <div className="flex items-center gap-8">
            <div className="w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Subscription Control Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="hidden lg:block bg-card rounded-lg border border-border p-6"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Quick Controls</h3>
          <div className="space-y-3">
            {/* Subscription Stats */}
            <div className="bg-muted/50 rounded-lg p-4 space-y-2 mb-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Active Subscriptions:</span>
                <span className="font-semibold text-foreground">5</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Monthly Cost:</span>
                <span className="font-semibold text-cyan-400">$146.50</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Paused:</span>
                <span className="font-semibold text-orange-400">1</span>
              </div>
            </div>

            {/* Control Buttons */}
            <motion.button
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Pause className="w-4 h-4" />
              Pause Subscriptions
            </motion.button>

            <motion.button
              className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-muted hover:bg-muted/80 text-foreground text-sm font-medium rounded-lg transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-4 h-4" />
              Resume Paused
            </motion.button>

            {/* Alert Section */}
            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 mt-4">
              <div className="flex gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-yellow-600">Upcoming Renewals</p>
                  <p className="text-xs text-yellow-600/80">3 subscriptions renewing this week</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KPI Spend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-cyan-600 rounded-lg p-4"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-sm text-cyan-100">KPI Spend:</p>
              <p className="text-2xl font-bold text-white">333</p>
            </div>
          </div>
          <div className="h-16">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#0e7490"
                  fill="#0891b2"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Total Spend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-green-600 rounded-lg p-4"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-sm text-green-100">Total Spend:</p>
              <p className="text-2xl font-bold text-white">146.50$</p>
            </div>
          </div>
          <div className="h-16">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#15803d"
                  fill="#16a34a"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* KPI Cost */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-card rounded-lg border border-border p-4"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-sm text-muted-foreground">KPI Cost:</p>
              <p className="text-2xl font-bold text-foreground">145.30</p>
            </div>
          </div>
          <div className="h-16">
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={treemapData}
                dataKey="size"
                aspectRatio={4 / 3}
                stroke="#1f2937"
              >
                {treemapData.map((item, index) => (
                  <Cell key={`cell-${index}`} fill={item.fill} />
                ))}
              </Treemap>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
