"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { TrendingUp, ArrowLeft, User, Mail, Phone, Lock, Users } from "lucide-react"
import Link from "next/link"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
    agreeTerms: false,
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!")
      setLoading(false)
      return
    }

    if (!formData.agreeTerms) {
      alert("Please agree to the terms and conditions!")
      setLoading(false)
      return
    }

    try {
      // Submit to Formspree
      const formspreeResponse = await fetch("https://formspree.io/f/xwpqrovy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "registration",
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          referralCode: formData.referralCode,
          timestamp: new Date().toISOString(),
        }),
      })

      // Store user data in localStorage (simulate database)
      const userData = {
        id: Date.now(),
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        referralCode: formData.referralCode,
        balance: 0,
        referralEarnings: 0,
        investments: [],
        referrals: [],
        tasks: [
          { id: 1, title: "Complete Profile", reward: 100, completed: false },
          { id: 2, title: "Verify Email", reward: 200, completed: false },
          { id: 3, title: "Make First Investment", reward: 500, completed: false },
          { id: 4, title: "Refer 3 Friends", reward: 1000, completed: false },
          { id: 5, title: "Share on Social Media", reward: 150, completed: false },
          { id: 6, title: "Join Telegram Group", reward: 100, completed: false },
        ],
        joinDate: new Date().toISOString(),
      }

      localStorage.setItem("roiboom_user", JSON.stringify(userData))
      localStorage.setItem("roiboom_logged_in", "true")

      alert("Registration successful! Welcome to ROIBoom!")
      window.location.href = "/dashboard"
    } catch (error) {
      alert("Registration failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 py-12 px-4">
      <div className="container mx-auto max-w-md">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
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
            <CardTitle className="text-2xl text-white">Join ROIBoom</CardTitle>
            <CardDescription className="text-white/60">Start your journey to financial freedom</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="text-white flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-white flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-white flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-white flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Create a password"
                  required
                />
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-white flex items-center">
                  <Lock className="h-4 w-4 mr-2" />
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Confirm your password"
                  required
                />
              </div>

              <div>
                <Label htmlFor="referralCode" className="text-white flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  Referral Code (Optional)
                </Label>
                <Input
                  id="referralCode"
                  type="text"
                  value={formData.referralCode}
                  onChange={(e) => setFormData((prev) => ({ ...prev, referralCode: e.target.value }))}
                  className="bg-white/10 border-white/20 text-white"
                  placeholder="Enter referral code if you have one"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, agreeTerms: checked as boolean }))}
                />
                <Label htmlFor="terms" className="text-sm text-white/80">
                  I agree to the Terms of Service and Privacy Policy
                </Label>
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={loading}>
                {loading ? "Creating Account..." : "🚀 Join ROIBoom"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-white/60">
                Already have an account?{" "}
                <Link href="/login" className="text-green-400 hover:underline">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
