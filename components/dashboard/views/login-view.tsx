"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Lock, Mail, AlertCircle, CheckCircle2 } from "lucide-react"

interface LoginViewProps {
  onViewChange?: (view: string) => void
}

export function LoginView({ onViewChange }: LoginViewProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [emailError, setEmailError] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const [success, setSuccess] = useState(false)

  const validateEmail = (value: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    setEmailError(value.length > 0 && !isValid)
    return isValid
  }

  const validatePassword = (value: string) => {
    const isValid = value.length >= 6
    setPasswordError(value.length > 0 && !isValid)
    return isValid
  }

  const handleSubmit = () => {
    const emailValid = validateEmail(email)
    const passwordValid = validatePassword(password)
    
    if (emailValid && passwordValid) {
      setSuccess(true)
      setTimeout(() => {
        onViewChange?.("dashboard")
      }, 1500)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-card rounded-xl border border-border p-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <Lock className="w-5 h-5 text-violet-500" />
          <h2 className="text-xl font-semibold text-foreground">Sign in to The Hub</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Manage your subscriptions and spending</p>

        {/* Email Field */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Email address
          </label>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                validateEmail(e.target.value)
              }}
              placeholder="you@example.com"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
                emailError
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-border focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
              }`}
            />
          </div>
          {emailError && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
              <AlertCircle className="w-3 h-3" />
              <span>Enter a valid email address</span>
            </div>
          )}
        </div>

        {/* Password Field */}
        <div className="mb-2">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              validatePassword(e.target.value)
            }}
            placeholder="••••••••"
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
              passwordError
                ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-border focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
            }`}
          />
          {passwordError && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
              <AlertCircle className="w-3 h-3" />
              <span>Password must be at least 6 characters</span>
            </div>
          )}
        </div>

        <div className="flex justify-end mb-4">
          <button className="text-xs text-violet-500 hover:underline">Forgot password?</button>
        </div>

        {/* Submit Row */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            No account?{" "}
            <button
              onClick={() => onViewChange?.("register")}
              className="text-violet-500 hover:underline"
            >
              Register
            </button>
          </span>
          <motion.button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 text-white text-sm font-medium rounded-lg"
            whileHover={{ scale: 1.02, backgroundColor: "#5b33cc" }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail className="w-4 h-4" />
            Sign in
          </motion.button>
        </div>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-sm text-green-500"
          >
            <CheckCircle2 className="w-4 h-4" />
            Signed in successfully! Redirecting...
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
