import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { planId, amount } = body

    // Get authorization header
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Investment plans configuration
    const plans = {
      starter: {
        name: "Starter Plan",
        minAmount: 100,
        maxAmount: 999,
        dailyReturn: 0.015,
        duration: 30,
      },
      premium: {
        name: "Premium Plan",
        minAmount: 1000,
        maxAmount: 9999,
        dailyReturn: 0.025,
        duration: 45,
      },
      vip: {
        name: "VIP Plan",
        minAmount: 10000,
        maxAmount: 100000,
        dailyReturn: 0.04,
        duration: 60,
      },
    }

    // Validation
    if (!planId || !plans[planId as keyof typeof plans]) {
      return NextResponse.json({ error: "Invalid investment plan" }, { status: 400 })
    }

    const selectedPlan = plans[planId as keyof typeof plans]

    if (!amount || amount < selectedPlan.minAmount || amount > selectedPlan.maxAmount) {
      return NextResponse.json(
        { error: `Investment amount must be between $${selectedPlan.minAmount} and $${selectedPlan.maxAmount}` },
        { status: 400 },
      )
    }

    // Here you would typically:
    // 1. Validate user token and get user ID
    // 2. Check user balance
    // 3. Deduct amount from user balance
    // 4. Create investment record in database
    // 5. Schedule daily return payments

    // Mock investment creation
    const investment = {
      id: "inv_" + Date.now(),
      userId: "user_123", // Extract from token
      planId,
      planName: selectedPlan.name,
      amount,
      dailyReturn: amount * selectedPlan.dailyReturn,
      duration: selectedPlan.duration,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + selectedPlan.duration * 24 * 60 * 60 * 1000).toISOString(),
      status: "active",
      totalReturns: 0,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json({
      success: true,
      message: "Investment created successfully",
      investment,
    })
  } catch (error) {
    console.error("Investment creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
