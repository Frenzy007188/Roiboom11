"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Shield, Zap, ArrowRight, CheckCircle, Gift } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: CheckCircle,
      title: "No Tasks, No Stress",
      description: "Just invest & relax - your money works for you",
    },
    {
      icon: Shield,
      title: "Admin-Verified Payments",
      description: "Every transaction is verified by our admin team",
    },
    {
      icon: Zap,
      title: "Secured by Flutterwave",
      description: "Bank-level security for all transactions",
    },
    {
      icon: TrendingUp,
      title: "Fully Transparent System",
      description: "Track your investments in real-time",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">ROIBoom</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="#how-it-works" className="text-white/80 hover:text-white transition-colors">
                How It Works
              </Link>
              <Link href="#features" className="text-white/80 hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#referral" className="text-white/80 hover:text-white transition-colors">
                Referral
              </Link>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-green-400 text-green-400 hover:bg-green-400 hover:text-white bg-transparent"
                >
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-green-600 hover:bg-green-700">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Badge className="mb-6 bg-green-600/20 text-green-300 border-green-400 text-lg px-4 py-2">
              🚀 ROIBOOM IS LIVE! 💥
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Your gateway to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                safe and steady returns
              </span>{" "}
              is here! 💼
            </h1>

            <div className="max-w-4xl mx-auto mb-8">
              <p className="text-xl text-white/90 mb-4">🌟 Looking for a platform that actually pays?</p>
              <p className="text-lg text-white/80 mb-6">
                Tired of risky deals and failed promises? Welcome to ROIBoom – The investment platform that delivers
                real results without stress.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/register">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4">
                  💳 Join Now. Start Earning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-4 bg-transparent"
                >
                  Learn How It Works
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">₦20K - ₦500K</div>
                <div className="text-white/60">Investment Range</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">14 Days</div>
                <div className="text-white/60">Investment Period</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">50%</div>
                <div className="text-white/60">Profit Return</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">₦1,000</div>
                <div className="text-white/60">Referral Bonus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">🔥 HOW IT WORKS</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Simple, transparent, and profitable - here's how ROIBoom works
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <CardTitle className="text-white">Invest Your Money</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">✅ Invest between ₦20,000 and ₦500,000 in our secure platform</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <CardTitle className="text-white">Get Your Capital Back</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">✅ Day 7 – Get back 100% of your capital safely</p>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <CardTitle className="text-white">Receive Your Profit</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/80">✅ Day 14 – Receive 50% profit on your investment</p>
              </CardContent>
            </Card>
          </div>

          {/* Example Calculation */}
          <Card className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-400/20 backdrop-blur-sm max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-white">💰 Example Investment</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4">
                <div className="text-lg text-white/90">
                  <strong>Invest ₦100,000</strong>
                </div>
                <div className="flex justify-center items-center space-x-4">
                  <div className="text-center">
                    <div className="text-green-400 font-bold">Day 7</div>
                    <div className="text-white">₦100,000</div>
                    <div className="text-white/60 text-sm">(Capital)</div>
                  </div>
                  <div className="text-white text-2xl">+</div>
                  <div className="text-center">
                    <div className="text-green-400 font-bold">Day 14</div>
                    <div className="text-white">₦50,000</div>
                    <div className="text-white/60 text-sm">(Profit)</div>
                  </div>
                  <div className="text-white text-2xl">=</div>
                  <div className="text-center">
                    <div className="text-green-400 font-bold">Total</div>
                    <div className="text-2xl font-bold text-green-400">₦150,000</div>
                    <div className="text-white/60 text-sm">in 14 days</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Referral Section */}
      <section id="referral" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">🎁 Referral Bonus</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Earn more by referring friends and family to ROIBoom
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <Gift className="h-12 w-12 text-green-400 mb-4" />
                <CardTitle className="text-white">How Referral Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-white/80">Earn ₦1,000 for every downline that invests</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-white/80">🔁 Bonus is paid again each time your referral re-invests</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-white/80">The earning cycle never ends!</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <span className="text-white/80">💵 Minimum withdrawal for referral bonus: ₦1,000</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-400/20 backdrop-blur-sm">
              <CardHeader>
                <Users className="h-12 w-12 text-green-400 mb-4" />
                <CardTitle className="text-white">Unlimited Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-400 mb-2">∞</div>
                  <p className="text-white/80 mb-4">No limit to how much you can earn through referrals</p>
                  <div className="bg-black/20 rounded-lg p-4">
                    <div className="text-sm text-white/60 mb-2">Example:</div>
                    <div className="text-white">
                      5 referrals × ₦1,000 = <span className="text-green-400 font-bold">₦5,000</span>
                    </div>
                    <div className="text-white/60 text-sm mt-2">+ recurring bonuses when they re-invest</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">🛡️ WHY CHOOSE ROIBOOM?</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              We're committed to providing a secure, transparent, and profitable investment experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm text-center">
                <CardHeader>
                  <feature.icon className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-2 bg-green-600/20 border border-green-400/20 rounded-lg px-6 py-3">
              <Shield className="h-5 w-5 text-green-400" />
              <span className="text-white">Fast payouts & responsive support</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Card className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-400/20 backdrop-blur-sm max-w-2xl mx-auto">
            <CardContent className="py-12">
              <h2 className="text-3xl font-bold text-white mb-4">ROIBoom – Where your money works for you</h2>
              <p className="text-white/80 mb-8">Join thousands of investors who are already earning with ROIBoom</p>
              <Link href="/register">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-4">
                  🚀 Start Your Investment Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-white/10 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">ROIBoom</span>
              </div>
              <p className="text-white/60">Your gateway to safe and steady returns.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <div className="space-y-2">
                <Link href="#how-it-works" className="block text-white/60 hover:text-white">
                  How It Works
                </Link>
                <Link href="#features" className="block text-white/60 hover:text-white">
                  Features
                </Link>
                <Link href="#referral" className="block text-white/60 hover:text-white">
                  Referral Program
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Account</h4>
              <div className="space-y-2">
                <Link href="/register" className="block text-white/60 hover:text-white">
                  Sign Up
                </Link>
                <Link href="/login" className="block text-white/60 hover:text-white">
                  Login
                </Link>
                <Link href="/dashboard" className="block text-white/60 hover:text-white">
                  Dashboard
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <div className="space-y-2">
                <Link href="#" className="block text-white/60 hover:text-white">
                  Help Center
                </Link>
                <Link href="#" className="block text-white/60 hover:text-white">
                  Contact Us
                </Link>
                <Link href="#" className="block text-white/60 hover:text-white">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 ROIBoom. All rights reserved. Secured by Flutterwave.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
