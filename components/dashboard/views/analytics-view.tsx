"use client"

import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Treemap,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts"

const lineData = [
  { name: "Jan", value: 200 },
  { name: "Feb", value: 280 },
  { name: "Mar", value: 220 },
  { name: "Apr", value: 350 },
  { name: "May", value: 300 },
  { name: "Jun", value: 420 },
  { name: "Jul", value: 380 },
  { name: "Aug", value: 450 },
  { name: "Sep", value: 400 },
  { name: "Oct", value: 480 },
  { name: "Nov", value: 440 },
  { name: "Dec", value: 500 },
]

const areaData = [
  { name: "Jan", value: 100 },
  { name: "Feb", value: 150 },
  { name: "Mar", value: 120 },
  { name: "Apr", value: 180 },
  { name: "May", value: 160 },
  { name: "Jun", value: 200 },
]

const barData = [
  { name: "Mon", value: 40 },
  { name: "Tue", value: 60 },
  { name: "Wed", value: 45 },
  { name: "Thu", value: 80 },
  { name: "Fri", value: 55 },
  { name: "Sat", value: 70 },
  { name: "Sun", value: 50 },
]

const treemapData = [
  { name: "Netflix", size: 45, fill: "#EF4444" },
  { name: "Amazon", size: 35, fill: "#F97316" },
  { name: "YouTube", size: 28, fill: "#EAB308" },
  { name: "iCloud", size: 22, fill: "#22C55E" },
  { name: "Spotify", size: 20, fill: "#06B6D4" },
  { name: "Others", size: 15, fill: "#8B5CF6" },
]

export function AnalyticsView() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Analytics</h2>
        <motion.button
          className="px-4 py-2 bg-muted text-foreground text-sm rounded-md border border-border"
          whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)" }}
          whileTap={{ scale: 0.95 }}
        >
          Export to CSV
        </motion.button>
      </div>

      {/* Main Line Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card rounded-lg border border-border p-6"
      >
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b7280", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#6b7280", fontSize: 12 }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bottom Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-card rounded-lg border border-border p-4"
        >
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 10 }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#f97316"
                  fill="#f97316"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="bg-card rounded-lg border border-border p-4"
        >
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 10 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 10 }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Treemap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="bg-card rounded-lg border border-border p-4"
        >
          <div className="h-40">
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
