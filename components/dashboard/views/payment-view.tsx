"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CreditCard, Lock, ArrowLeft } from "lucide-react"

interface PaymentViewProps {
  onViewChange?: (view: string) => void
}

export function PaymentView({ onViewChange }: PaymentViewProps) {
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [cardHolder, setCardHolder] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(" ") : value
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    alert("Payment successful!")
    onViewChange?.("subscriptions")
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Back Button */}
      <motion.button
        onClick={() => onViewChange?.("subscriptions")}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        whileHover={{ x: -4 }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Subscriptions
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card rounded-xl border border-border p-6 space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto">
            <CreditCard className="w-7 h-7 text-orange-500" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Payment Details</h2>
          <p className="text-sm text-muted-foreground">Enter your card information to complete payment</p>
        </div>

        {/* Card Preview */}
        <div className="relative h-44 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-5 overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="w-10 h-7 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded" />
              <span className="text-xs text-muted-foreground">CREDIT CARD</span>
            </div>
            
            <div className="space-y-3">
              <p className="text-lg tracking-widest text-foreground font-mono">
                {cardNumber || "•••• •••• •••• ••••"}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Card Holder</p>
                  <p className="text-sm text-foreground">{cardHolder || "YOUR NAME"}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Expires</p>
                  <p className="text-sm text-foreground">{expiryDate || "MM/YY"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Card Number</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="w-full bg-muted border border-border rounded-lg py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Card Holder Name</label>
            <input
              type="text"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
              placeholder="JOHN DOE"
              className="w-full bg-muted border border-border rounded-lg py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Expiry Date</label>
              <input
                type="text"
                value={expiryDate}
                onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                placeholder="MM/YY"
                maxLength={5}
                className="w-full bg-muted border border-border rounded-lg py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">CVV</label>
              <div className="relative">
                <input
                  type="password"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
                  placeholder="•••"
                  maxLength={4}
                  className="w-full bg-muted border border-border rounded-lg py-2.5 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between py-3 border-t border-border">
            <span className="text-sm text-muted-foreground">Total Amount</span>
            <span className="text-lg font-semibold text-foreground">$79.95</span>
          </div>

          <motion.button
            type="submit"
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 text-white font-medium rounded-lg disabled:opacity-50"
            whileHover={{ scale: 1.02, boxShadow: "0 4px 15px rgba(249, 115, 22, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                Pay Securely
              </>
            )}
          </motion.button>

          <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
            <Lock className="w-3 h-3" />
            Your payment information is encrypted and secure
          </p>
        </form>
      </motion.div>
    </div>
  )
}
