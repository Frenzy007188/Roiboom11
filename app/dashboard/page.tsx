"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  DollarSign,
  PlusCircle,
  MinusCircle,
  Users,
  Gift,
  CheckCircle,
  Clock,
  Bell,
  Settings,
  LogOut,
  Copy,
  Share2,
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem("roiboom_logged_in")
    if (!isLoggedIn) {
      window.location.href = "/login"
      return
    }

    // Get user data
    const userData = localStorage.getItem("roiboom_user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const handleTaskComplete = (taskId: number) => {
    if (!user) return

    const updatedUser = { ...user }
    const task = updatedUser.tasks.find((t: any) => t.id === taskId)
    if (task && !task.completed) {
      task.completed = true
      updatedUser.balance += task.reward
      setUser(updatedUser)
      localStorage.setItem("roiboom_user", JSON.stringify(updatedUser))
      alert(`Task completed! You earned ₦${task.reward}`)
    }
  }

  const copyReferralCode = () => {
    if (user) {
      const referralCode = `ROIBOOM${user.id}`
      navigator.clipboard.writeText(referralCode)
      alert("Referral code copied to clipboard!")
    }
  }

  const shareReferralLink = () => {
    if (user) {
      const referralLink = `${window.location.origin}/register?ref=ROIBOOM${user.id}`
      navigator.clipboard.writeText(referralLink)
      alert("Referral link copied to clipboard!")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 flex items-center justify-center">
        <div className="text-white text-xl">Please log in to access your dashboard</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ROIBoom</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
                <Settings className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white/80 hover:text-white"
                onClick={() => {
                  localStorage.removeItem("roiboom_logged_in")
                  window.location.href = "/"
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.fullName}!</h1>
          <p className="text-white/60">Here's your ROIBoom investment overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Account Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">₦{user.balance.toLocaleString()}</div>
              <p className="text-xs text-green-400">Available for withdrawal</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Total Invested</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                ₦{user.investments.reduce((sum: number, inv: any) => sum + inv.amount, 0).toLocaleString()}
              </div>
              <p className="text-xs text-white/60">Across {user.investments.length} investments</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Referral Earnings</CardTitle>
              <Gift className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">₦{user.referralEarnings.toLocaleString()}</div>
              <p className="text-xs text-green-400">{user.referrals.length} referrals</p>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-white/80">Tasks Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {user.tasks.filter((t: any) => t.completed).length}/{user.tasks.length}
              </div>
              <p className="text-xs text-white/60">Earn more by completing tasks</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Link href="/deposit">
            <Button className="w-full bg-green-600 hover:bg-green-700 h-12">
              <PlusCircle className="h-4 w-4 mr-2" />
              Deposit
            </Button>
          </Link>
          <Link href="/withdraw">
            <Button className="w-full bg-red-600 hover:bg-red-700 h-12">
              <MinusCircle className="h-4 w-4 mr-2" />
              Withdraw
            </Button>
          </Link>
          <Link href="/invest">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12">
              <TrendingUp className="h-4 w-4 mr-2" />
              Invest
            </Button>
          </Link>
          <Button className="w-full bg-purple-600 hover:bg-purple-700 h-12" onClick={shareReferralLink}>
            <Users className="h-4 w-4 mr-2" />
            Refer
          </Button>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="investments" className="space-y-6">
          <TabsList className="bg-white/10 border-white/20">
            <TabsTrigger value="investments" className="data-[state=active]:bg-green-600">
              Investments
            </TabsTrigger>
            <TabsTrigger value="tasks" className="data-[state=active]:bg-green-600">
              Tasks
            </TabsTrigger>
            <TabsTrigger value="referrals" className="data-[state=active]:bg-green-600">
              Referrals
            </TabsTrigger>
            <TabsTrigger value="transactions" className="data-[state=active]:bg-green-600">
              Transactions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="investments">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Your Investments</CardTitle>
                <CardDescription className="text-white/60">Track your active and completed investments</CardDescription>
              </CardHeader>
              <CardContent>
                {user.investments.length === 0 ? (
                  <div className="text-center py-12">
                    <TrendingUp className="h-12 w-12 text-white/40 mx-auto mb-4" />
                    <p className="text-white/60 mb-4">No investments yet</p>
                    <Link href="/invest">
                      <Button className="bg-green-600 hover:bg-green-700">Make Your First Investment</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.investments.map((investment: any, index: number) => (
                      <div key={index} className="p-4 bg-white/5 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-white font-medium">Investment #{index + 1}</h3>
                          <Badge className="bg-green-600">Active</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-white/60">Amount:</span>
                            <span className="text-white ml-2">₦{investment.amount.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-white/60">Expected Return:</span>
                            <span className="text-green-400 ml-2">₦{(investment.amount * 1.5).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tasks">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Earn More with Tasks</CardTitle>
                <CardDescription className="text-white/60">Complete these tasks to earn extra rewards</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {user.tasks.map((task: any) => (
                    <div key={task.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${task.completed ? "bg-green-600/20" : "bg-gray-600/20"}`}>
                          {task.completed ? (
                            <CheckCircle className="h-4 w-4 text-green-400" />
                          ) : (
                            <Clock className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <p className="text-white font-medium">{task.title}</p>
                          <p className="text-white/60 text-sm">Reward: ₦{task.reward}</p>
                        </div>
                      </div>
                      {!task.completed && (
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleTaskComplete(task.id)}
                        >
                          Complete
                        </Button>
                      )}
                      {task.completed && <Badge className="bg-green-600">Completed</Badge>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals">
            <div className="grid gap-6">
              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Your Referral Code</CardTitle>
                  <CardDescription className="text-white/60">
                    Share this code and earn ₦1,000 for each referral
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 p-3 bg-black/20 rounded-lg">
                      <code className="text-green-400 text-lg font-mono">ROIBOOM{user.id}</code>
                    </div>
                    <Button onClick={copyReferralCode} className="bg-green-600 hover:bg-green-700">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button onClick={shareReferralLink} className="bg-blue-600 hover:bg-blue-700">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Your Referrals</CardTitle>
                  <CardDescription className="text-white/60">
                    People who joined using your referral code
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {user.referrals.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-white/40 mx-auto mb-4" />
                      <p className="text-white/60">No referrals yet</p>
                      <p className="text-white/40 text-sm">Share your code to start earning!</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {user.referrals.map((referral: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div>
                            <p className="text-white">{referral.name}</p>
                            <p className="text-white/60 text-sm">Joined {referral.date}</p>
                          </div>
                          <Badge className="bg-green-600">₦1,000</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">Transaction History</CardTitle>
                <CardDescription className="text-white/60">
                  Your recent deposits, withdrawals, and earnings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <DollarSign className="h-12 w-12 text-white/40 mx-auto mb-4" />
                  <p className="text-white/60">No transactions yet</p>
                  <p className="text-white/40 text-sm">Your transaction history will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
