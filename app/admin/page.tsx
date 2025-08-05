"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, DollarSign, TrendingUp, AlertTriangle, CheckCircle, XCircle, Shield, Settings } from "lucide-react"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDeposits: 0,
    pendingWithdrawals: 0,
    totalInvestments: 0,
  })

  const [deposits, setDeposits] = useState([
    {
      id: 1,
      userName: "John Doe",
      email: "john@example.com",
      amount: 50000,
      status: "pending",
      date: "2024-01-15",
    },
    {
      id: 2,
      userName: "Jane Smith",
      email: "jane@example.com",
      amount: 100000,
      status: "pending",
      date: "2024-01-14",
    },
  ])

  const [withdrawals, setWithdrawals] = useState([
    {
      id: 1,
      userName: "Bob Johnson",
      email: "bob@example.com",
      amount: 25000,
      bankName: "GTBank",
      accountNumber: "0123456789",
      status: "pending",
      date: "2024-01-13",
    },
  ])

  useEffect(() => {
    // Check if admin is already authenticated
    const adminAuth = localStorage.getItem("roiboom_admin_auth")
    if (adminAuth === "true") {
      setIsAuthenticated(true)
    }

    // Check URL for admin access
    if (window.location.hash === "#admin" || window.location.pathname === "/admin") {
      // Show admin login
    }
  }, [])

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (password === "admin2.0") {
      setIsAuthenticated(true)
      localStorage.setItem("roiboom_admin_auth", "true")
      alert("Admin access granted!")
    } else {
      alert("Invalid admin password!")
    }
    setLoading(false)
  }

  const handleApproveDeposit = async (depositId: number) => {
    const deposit = deposits.find((d) => d.id === depositId)
    if (!deposit) return

    try {
      // Submit approval to Formspree
      await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "deposit_approved",
          depositId,
          userName: deposit.userName,
          email: deposit.email,
          amount: deposit.amount,
          timestamp: new Date().toISOString(),
        }),
      })

      // Update deposit status
      setDeposits((prev) => prev.map((d) => (d.id === depositId ? { ...d, status: "approved" } : d)))

      alert("Deposit approved successfully!")
    } catch (error) {
      alert("Failed to approve deposit")
    }
  }

  const handleRejectDeposit = async (depositId: number) => {
    const deposit = deposits.find((d) => d.id === depositId)
    if (!deposit) return

    try {
      // Submit rejection to Formspree
      await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "deposit_rejected",
          depositId,
          userName: deposit.userName,
          email: deposit.email,
          amount: deposit.amount,
          timestamp: new Date().toISOString(),
        }),
      })

      // Update deposit status
      setDeposits((prev) => prev.map((d) => (d.id === depositId ? { ...d, status: "rejected" } : d)))

      alert("Deposit rejected!")
    } catch (error) {
      alert("Failed to reject deposit")
    }
  }

  const handleApproveWithdrawal = async (withdrawalId: number) => {
    const withdrawal = withdrawals.find((w) => w.id === withdrawalId)
    if (!withdrawal) return

    try {
      // Submit approval to Formspree
      await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "withdrawal_approved",
          withdrawalId,
          userName: withdrawal.userName,
          email: withdrawal.email,
          amount: withdrawal.amount,
          bankName: withdrawal.bankName,
          accountNumber: withdrawal.accountNumber,
          timestamp: new Date().toISOString(),
        }),
      })

      // Update withdrawal status
      setWithdrawals((prev) => prev.map((w) => (w.id === withdrawalId ? { ...w, status: "approved" } : w)))

      alert("Withdrawal approved successfully!")
    } catch (error) {
      alert("Failed to approve withdrawal")
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 flex items-center justify-center px-4">
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm max-w-md w-full">
          <CardHeader className="text-center">
            <Shield className="h-12 w-12 text-red-400 mx-auto mb-4" />
            <CardTitle className="text-2xl text-white">Admin Access</CardTitle>
            <CardDescription className="text-white/60">Enter admin password to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <Label htmlFor="password" className="text-white">
                  Admin Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Enter admin password"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={loading}>
                {loading ? "Authenticating..." : "Access Admin Panel"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900">
      {/* Admin Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-red-400" />
              <span className="text-2xl font-bold text-white">ROIBoom Admin</span>
            </div>
            <div className="flex items-center space-x-4">
              <Badge className="bg-red-600">Admin Panel</Badge>
              <Button
                variant="outline"
                className="border-white/20 text-white bg-transparent"
                onClick={() => {
                  localStorage.removeItem("roiboom_admin_auth")
                  setIsAuthenticated(false)
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Total Users</CardTitle>
              <Users className="h-4 w-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalUsers}</div>
              <p className="text-xs text-green-400">Platform users</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Total Deposits</CardTitle>
              <DollarSign className="h-4 w-4 text-red-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">₦{stats.totalDeposits.toLocaleString()}</div>
              <p className="text-xs text-white/60">All time deposits</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Pending Withdrawals</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">₦{stats.pendingWithdrawals.toLocaleString()}</div>
              <p className="text-xs text-yellow-400">Requires approval</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Active Investments</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.totalInvestments}</div>
              <p className="text-xs text-white/60">Currently running</p>
            </CardContent>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="deposits" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="deposits" className="data-[state=active]:bg-red-600">
              Pending Deposits
            </TabsTrigger>
            <TabsTrigger value="withdrawals" className="data-[state=active]:bg-red-600">
              Pending Withdrawals
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-red-600">
              User Management
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-red-600">
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="deposits">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Pending Deposits</CardTitle>
                <CardDescription className="text-white/60">Review and approve user deposits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {deposits
                    .filter((d) => d.status === "pending")
                    .map((deposit) => (
                      <div key={deposit.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                            <DollarSign className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{deposit.userName}</p>
                            <p className="text-white/60 text-sm">{deposit.email}</p>
                            <p className="text-white/40 text-xs">{deposit.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-white font-medium">₦{deposit.amount.toLocaleString()}</p>
                            <Badge className="bg-yellow-600">Pending</Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-700"
                              onClick={() => handleApproveDeposit(deposit.id)}
                            >
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleRejectDeposit(deposit.id)}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  {deposits.filter((d) => d.status === "pending").length === 0 && (
                    <div className="text-center py-8">
                      <DollarSign className="h-12 w-12 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60">No pending deposits</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="withdrawals">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Pending Withdrawals</CardTitle>
                <CardDescription className="text-white/60">Review and approve user withdrawals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {withdrawals
                    .filter((w) => w.status === "pending")
                    .map((withdrawal) => (
                      <div key={withdrawal.id} className="p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="text-white font-medium">{withdrawal.userName}</p>
                            <p className="text-white/60 text-sm">{withdrawal.email}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-medium">₦{withdrawal.amount.toLocaleString()}</p>
                            <Badge className="bg-yellow-600">Pending</Badge>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                          <div>
                            <span className="text-white/60">Bank:</span>
                            <span className="text-white ml-2">{withdrawal.bankName}</span>
                          </div>
                          <div>
                            <span className="text-white/60">Account:</span>
                            <span className="text-white ml-2">{withdrawal.accountNumber}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApproveWithdrawal(withdrawal.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Approve
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    ))}
                  {withdrawals.filter((w) => w.status === "pending").length === 0 && (
                    <div className="text-center py-8">
                      <AlertTriangle className="h-12 w-12 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60">No pending withdrawals</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">User Management</CardTitle>
                <CardDescription className="text-white/60">Manage platform users and their accounts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Users className="h-12 w-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">User management features</p>
                  <p className="text-white/40 text-sm">View and manage all registered users</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Platform Settings</CardTitle>
                <CardDescription className="text-white/60">Configure platform-wide settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Settings className="h-12 w-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">Settings panel</p>
                  <p className="text-white/40 text-sm">Configure investment plans and platform settings</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
