"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { UserPlus, AlertCircle, CheckCircle2 } from "lucide-react"

interface RegisterViewProps {
  onViewChange?: (view: string) => void
}

export function RegisterView({ onViewChange }: RegisterViewProps) {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  
  const [errors, setErrors] = useState({
    firstName: false,
    lastName: false,
    email: false,
    password: false,
    confirmPassword: false,
  })
  
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [strengthLabel, setStrengthLabel] = useState("Enter a password")
  const [success, setSuccess] = useState(false)

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  }

  const checkPasswordStrength = (pass: string) => {
    let strength = 0
    if (pass.length >= 8) strength++
    if (/[A-Z]/.test(pass)) strength++
    if (/[0-9]/.test(pass)) strength++
    if (/[^A-Za-z0-9]/.test(pass)) strength++
    
    setPasswordStrength(strength)
    
    const labels = ["Weak", "Fair", "Good", "Strong"]
    setStrengthLabel(pass.length > 0 ? labels[strength - 1] || "Weak" : "Enter a password")
  }

  const getStrengthColor = () => {
    const colors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"]
    return colors[passwordStrength - 1] || "bg-muted"
  }

  const handleSubmit = () => {
    const newErrors = {
      firstName: firstName.length === 0,
      lastName: lastName.length === 0,
      email: !validateEmail(email),
      password: password.length < 8,
      confirmPassword: confirmPassword !== password || confirmPassword.length === 0,
    }
    
    setErrors(newErrors)
    
    if (!Object.values(newErrors).some(Boolean)) {
      setSuccess(true)
      setTimeout(() => {
        onViewChange?.("login")
      }, 2000)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md bg-card rounded-xl border border-border p-8"
      >
        <div className="flex items-center gap-2 mb-1">
          <UserPlus className="w-5 h-5 text-cyan-500" />
          <h2 className="text-xl font-semibold text-foreground">Create your account</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Track all your subscriptions in one place</p>

        {/* Name Fields */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
              First name
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value)
                setErrors({ ...errors, firstName: false })
              }}
              placeholder="Jane"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
                errors.firstName
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-border focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              }`}
            />
            {errors.firstName && (
              <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
                <AlertCircle className="w-3 h-3" />
                <span>Required</span>
              </div>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
              Last name
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value)
                setErrors({ ...errors, lastName: false })
              }}
              placeholder="Doe"
              className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
                errors.lastName
                  ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                  : "border-border focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              }`}
            />
            {errors.lastName && (
              <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
                <AlertCircle className="w-3 h-3" />
                <span>Required</span>
              </div>
            )}
          </div>
        </div>

        {/* Email Field */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Email address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setErrors({ ...errors, email: false })
            }}
            placeholder="jane@example.com"
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
              errors.email
                ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-border focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            }`}
          />
          {errors.email && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
              <AlertCircle className="w-3 h-3" />
              <span>Enter a valid email</span>
            </div>
          )}
        </div>

        {/* Password Field */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              checkPasswordStrength(e.target.value)
              setErrors({ ...errors, password: false })
            }}
            placeholder="Choose a strong password"
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
              errors.password
                ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-border focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            }`}
          />
          {/* Password Strength Bar */}
          <div className="h-1 bg-muted rounded mt-2 overflow-hidden">
            <motion.div
              className={`h-full ${getStrengthColor()}`}
              initial={{ width: 0 }}
              animate={{ width: `${passwordStrength * 25}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className="text-xs text-muted-foreground mt-1">{strengthLabel}</span>
          {errors.password && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
              <AlertCircle className="w-3 h-3" />
              <span>Password must be at least 8 characters</span>
            </div>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1.5">
            Confirm password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value)
              setErrors({ ...errors, confirmPassword: false })
            }}
            placeholder="Repeat password"
            className={`w-full px-3 py-2.5 text-sm rounded-lg border bg-background text-foreground transition-all outline-none ${
              errors.confirmPassword
                ? "border-red-500 focus:ring-2 focus:ring-red-500/20"
                : "border-border focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            }`}
          />
          {errors.confirmPassword && (
            <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
              <AlertCircle className="w-3 h-3" />
              <span>{"Passwords don't match"}</span>
            </div>
          )}
        </div>

        {/* Submit Row */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Already registered?{" "}
            <button
              onClick={() => onViewChange?.("login")}
              className="text-cyan-500 hover:underline"
            >
              Sign in
            </button>
          </span>
          <motion.button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 text-white text-sm font-medium rounded-lg"
            whileHover={{ scale: 1.02, backgroundColor: "#0891b2" }}
            whileTap={{ scale: 0.98 }}
          >
            <CheckCircle2 className="w-4 h-4" />
            Create account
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
            Account created! Check your email to confirm.
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
