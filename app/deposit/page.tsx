"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, ArrowLeft, CreditCard, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function DepositPage() {
  const [amount, setAmount] = useState("")
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("roiboom_user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const quickAmounts = [20000, 50000, 100000, 200000, 300000, 500000]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const depositAmount = Number.parseFloat(amount)

    if (depositAmount < 20000 || depositAmount > 500000) {
      alert("Deposit amount must be between ₦20,000 and ₦500,000")
      setLoading(false)
      return
    }

    try {
      // Submit deposit request to Formspree
      await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "deposit",
          userId: user?.id,
          userEmail: user?.email,
          userName: user?.fullName,
          amount: depositAmount,
          timestamp: new Date().toISOString(),
          status: "pending",
        }),
      })

      // Redirect to Korapay payment gateway
      const paymentUrl = `https://test-checkout.korapay.com/pay/7hGEMlHtjjzdhly?amount=${depositAmount}&email=${user?.email}&name=${user?.fullName}`

      // Store pending deposit in localStorage
      const pendingDeposit = {
        amount: depositAmount,
        timestamp: new Date().toISOString(),
        status: "pending",
      }
      localStorage.setItem("roiboom_pending_deposit", JSON.stringify(pendingDeposit))

      alert("Redirecting to payment gateway...")
      window.open(paymentUrl, "_blank")

      // Simulate successful payment after 5 seconds (for demo purposes)
      setTimeout(() => {
        const userData = localStorage.getItem("roiboom_user")
        if (userData) {
          const user = JSON.parse(userData)
          user.balance += depositAmount
          localStorage.setItem("roiboom_user", JSON.stringify(user))
          localStorage.removeItem("roiboom_pending_deposit")
          alert(`Deposit successful! ₦${depositAmount.toLocaleString()} has been added to your account.`)
          window.location.href = "/dashboard"
        }
      }, 5000)
    } catch (error) {
      alert("Deposit failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 py-12 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-white/80 hover:text-white mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center mr-2">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">ROIBoom</span>
          </div>
        </div>

        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-white">Make a Deposit</CardTitle>
            <CardDescription className="text-white/60">Add funds to start your investment journey</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Amount Selection */}
              <div>
                <Label htmlFor="amount" className="text-white text-lg mb-4 block">
                  Deposit Amount (₦)
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                  {quickAmounts.map((quickAmount) => (
                    <Button
                      key={quickAmount}
                      type="button"
                      variant={amount === quickAmount.toString() ? "default" : "outline"}
                      className={`${
                        amount === quickAmount.toString()
                          ? "bg-green-600 hover:bg-green-700"
                          : "border-white/20 text-white hover:bg-white/10 bg-transparent"
                      }`}
                      onClick={() => setAmount(quickAmount.toString())}
                    >
                      ₦{quickAmount.toLocaleString()}
                    </Button>
                  ))}
                </div>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter custom amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-white/10 border-white/20 text-white text-lg h-12"
                  min="20000"
                  max="500000"
                  required
                />
                <p className="text-white/60 text-sm mt-2">Minimum: ₦20,000 | Maximum: ₦500,000</p>
              </div>

              {/* Investment Plan Info */}
              <Card className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-400/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Investment Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between text-white/80">
                      <span>Day 7:</span>
                      <span className="text-green-400">Get 100% capital back</span>
                    </div>
                    <div className="flex justify-between text-white/80">
                      <span>Day 14:</span>
                      <span className="text-green-400">Receive 50% profit</span>
                    </div>
                    {amount && (
                      <div className="border-t border-white/10 pt-3">
                        <div className="flex justify-between text-white font-semibold">
                          <span>Your Total Return:</span>
                          <span className="text-green-400">
                            ₦{(Number.parseFloat(amount || "0") * 1.5).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">KORA</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">Korapay Gateway</p>
                      <p className="text-white/60 text-sm">Secured by Flutterwave</p>
                    </div>
                    <Badge className="bg-green-600">Secure</Badge>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                disabled={loading || !amount}
              >
                {loading ? "Processing..." : `Deposit ₦${Number.parseFloat(amount || "0").toLocaleString()}`}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-blue-600/20 rounded-lg border border-blue-400/20">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-blue-400 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold mb-2">Important Notes:</h4>
                  <ul className="text-white/80 text-sm space-y-1">
                    <li>• Deposits are processed instantly via Korapay</li>
                    <li>• All payments are secured by Flutterwave</li>
                    <li>• Admin verification required for large deposits</li>
                    <li>• Contact support for any payment issues</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
