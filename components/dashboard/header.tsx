"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Bell, User, LogOut, Menu } from "lucide-react"

interface HeaderProps {
  onViewChange?: (view: string) => void
  onToggleSidebar?: () => void
}

export function Header({ onViewChange, onToggleSidebar }: HeaderProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6">
      {/* Logo with Menu Toggle */}
      <motion.button
        onClick={onToggleSidebar}
        className="flex items-center gap-2 text-foreground font-semibold hover:text-cyan-400 transition-colors"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Menu className="w-5 h-5" />
        <span>SubTech</span>
      </motion.button>

      {/* Search Bar */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-muted border border-border rounded-md py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          />
        </div>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <motion.button
          onClick={() => onViewChange?.("alerts")}
          className="relative p-2 rounded-full hover:bg-muted transition-colors"
          whileHover={{ scale: 1.1, opacity: 0.9 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell className="w-5 h-5 text-foreground" />
          {/* Unread Indicator */}
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-cyan-500 rounded-full border-2 border-card" />
        </motion.button>

        {/* User Profile with Dropdown */}
        <div className="relative" ref={menuRef}>
          <motion.button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="w-9 h-9 rounded-full bg-muted border-2 border-border flex items-center justify-center"
            whileHover={{ scale: 1.1, opacity: 0.9 }}
            whileTap={{ scale: 0.95 }}
          >
            <User className="w-5 h-5 text-muted-foreground" />
          </motion.button>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {isUserMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50"
              >
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false)
                    onViewChange?.("login")
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
