"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, ArrowLeft, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function WithdrawPage() {
  const [amount, setAmount] = useState("")
  const [bankName, setBankName] = useState("")
  const [accountNumber, setAccountNumber] = useState("")
  const [accountName, setAccountName] = useState("")
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const userData = localStorage.getItem("roiboom_user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const withdrawAmount = Number.parseFloat(amount)

    if (withdrawAmount < 1000) {
      alert("Minimum withdrawal amount is ₦1,000")
      setLoading(false)
      return
    }

    if (withdrawAmount > user?.balance) {
      alert("Insufficient balance")
      setLoading(false)
      return
    }

    try {
      // Submit withdrawal request to Formspree
      await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "withdrawal",
          userId: user?.id,
          userEmail: user?.email,
          userName: user?.fullName,
          amount: withdrawAmount,
          bankName,
          accountNumber,
          accountName,
          timestamp: new Date().toISOString(),
          status: "pending",
        }),
      })

      alert("Withdrawal request submitted! Admin will process within 24 hours.")
      window.location.href = "/dashboard"
    } catch (error) {
      alert("Withdrawal request failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const nigerianBanks = [
    "Access Bank",
    "Zenith Bank",
    "GTBank",
    "First Bank",
    "UBA",
    "Fidelity Bank",
    "FCMB",
    "Sterling Bank",
    "Union Bank",
    "Wema Bank",
    "Polaris Bank",
    "Stanbic IBTC",
  ]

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
            <CardTitle className="text-2xl text-white">Withdraw Funds</CardTitle>
            <CardDescription className="text-white/60">Request withdrawal to your bank account</CardDescription>
            <div className="flex justify-center">
              <Badge className="bg-green-600/20 text-green-300 border-green-400">
                Available Balance: ₦{user?.balance?.toLocaleString() || "0"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="amount" className="text-white text-lg mb-4 block">
                  Withdrawal Amount (₦)
                </Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount to withdraw"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-white/10 border-white/20 text-white text-lg h-12"
                  min="1000"
                  max={user?.balance || 0}
                  required
                />
                <p className="text-white/60 text-sm mt-2">Minimum withdrawal: ₦1,000</p>
              </div>

              <div>
                <Label htmlFor="bankName" className="text-white">
                  Bank Name
                </Label>
                <Select onValueChange={setBankName}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select your bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {nigerianBanks.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="accountNumber" className="text-white">
                  Account Number
                </Label>
                <Input
                  id="accountNumber"
                  type="text"
                  placeholder="Enter your account number"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                  maxLength={10}
                  required
                />
              </div>

              <div>
                <Label htmlFor="accountName" className="text-white">
                  Account Name
                </Label>
                <Input
                  id="accountName"
                  type="text"
                  placeholder="Enter account holder name"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 h-12 text-lg"
                disabled={loading || !amount || !bankName || !accountNumber || !accountName}
              >
                {loading ? "Processing..." : `Withdraw ₦${Number.parseFloat(amount || "0").toLocaleString()}`}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-yellow-600/20 rounded-lg border border-yellow-400/20">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold mb-2">Withdrawal Policy:</h4>
                  <ul className="text-white/80 text-sm space-y-1">
                    <li>• Withdrawals are processed within 24 hours</li>
                    <li>• Admin verification required for all withdrawals</li>
                    <li>• Ensure account details are correct</li>
                    <li>• Contact support for urgent withdrawals</li>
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
