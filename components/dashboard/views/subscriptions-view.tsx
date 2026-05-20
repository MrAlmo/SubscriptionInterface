"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Pencil, Trash2, CreditCard } from "lucide-react"

interface Subscription {
  id: number
  service: string
  name: string
  cost: string
  billingDate: string
  status: "Active" | "Paused" | "Cancelled"
}

const initialSubscriptions: Subscription[] = [
  { id: 1, service: "Netflix", name: "Netflix", cost: "15.99$", billingDate: "Nov 12, 2026", status: "Active" },
  { id: 2, service: "Netflix", name: "Netflix", cost: "15.99$", billingDate: "Nov 12, 2026", status: "Paused" },
  { id: 3, service: "Netflix", name: "Netflix", cost: "15.99$", billingDate: "Nov 12, 2026", status: "Active" },
  { id: 4, service: "Netflix", name: "Netflix", cost: "15.99$", billingDate: "Nov 12, 2026", status: "Active" },
  { id: 5, service: "Netflix", name: "Netflix", cost: "15.99$", billingDate: "Nov 12, 2026", status: "Cancelled" },
]

const categories = ["All", "Entertainment", "Productivity", "Cloud", "Music"]
const statuses = ["All", "Active", "Paused", "Cancelled"]

const statusColors = {
  Active: "bg-green-500 text-white",
  Paused: "bg-orange-500 text-white",
  Cancelled: "bg-red-500 text-white",
}

interface SubscriptionsViewProps {
  onViewChange?: (view: string) => void
}

export function SubscriptionsView({ onViewChange }: SubscriptionsViewProps) {
  const [subscriptions, setSubscriptions] = useState(initialSubscriptions)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")

  const handleDelete = (id: number) => {
    setSubscriptions(subscriptions.filter((sub) => sub.id !== id))
    setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id))
  }

  const handleSelectAll = () => {
    if (selectedIds.length === filteredSubscriptions.length) {
      setSelectedIds([])
    } else {
      setSelectedIds(filteredSubscriptions.map((sub) => sub.id))
    }
  }

  const handleSelectOne = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  const filteredSubscriptions = subscriptions.filter((sub) => {
    if (selectedStatus !== "All" && sub.status !== selectedStatus) return false
    return true
  })

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Category</span>
          <div className="flex gap-1">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                  selectedCategory === cat
                    ? "bg-muted text-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Status</span>
          <div className="flex gap-1">
            {statuses.map((status) => (
              <motion.button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                  selectedStatus === status
                    ? "bg-muted text-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {status}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.button
          className="ml-auto px-4 py-2 bg-cyan-600 text-white text-sm rounded-md"
          whileHover={{ scale: 1.05, boxShadow: "0 4px 15px rgba(6, 182, 212, 0.4)" }}
          whileTap={{ scale: 0.95 }}
        >
          Add
        </motion.button>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card rounded-lg border border-border overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-medium text-foreground">Sub List</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">
                  <input 
                    type="checkbox" 
                    className="rounded border-border"
                    checked={selectedIds.length === filteredSubscriptions.length && filteredSubscriptions.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Service</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Cost</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Billing Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Payment Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSubscriptions.map((sub, index) => (
                <motion.tr
                  key={sub.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="border-b border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-3">
                    <input 
                      type="checkbox" 
                      className="rounded border-border"
                      checked={selectedIds.includes(sub.id)}
                      onChange={() => handleSelectOne(sub.id)}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold">
                      N
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground">{sub.name}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{sub.cost}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{sub.billingDate}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded ${statusColors[sub.status]}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <motion.button
                        className="p-1.5 hover:bg-muted rounded"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Pencil className="w-4 h-4 text-muted-foreground" />
                      </motion.button>
                      <motion.button
                        className="p-1.5 hover:bg-red-500/10 rounded"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(sub.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Pay Button - Bottom Right */}
      <div className="flex justify-end mt-6">
        <motion.button
          onClick={() => onViewChange?.("payment")}
          className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white text-sm font-medium rounded-lg"
          whileHover={{ scale: 1.02, boxShadow: "0 4px 15px rgba(249, 115, 22, 0.4)" }}
          whileTap={{ scale: 0.98 }}
        >
          <CreditCard className="w-4 h-4" />
          Pay Now
        </motion.button>
      </div>
    </div>
  )
}
