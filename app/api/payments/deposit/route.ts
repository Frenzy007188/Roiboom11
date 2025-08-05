import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, paymentMethod } = body

    // Get authorization header
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Validation
    if (!amount || amount < 10) {
      return NextResponse.json({ error: "Minimum deposit amount is $10" }, { status: 400 })
    }

    if (!paymentMethod) {
      return NextResponse.json({ error: "Payment method is required" }, { status: 400 })
    }

    // Calculate fees
    let fee = 0
    switch (paymentMethod) {
      case "card":
        fee = amount * 0.035 // 3.5%
        break
      case "crypto":
        fee = amount * 0.01 // 1%
        break
      case "bank":
        fee = 0 // 0%
        break
      default:
        return NextResponse.json({ error: "Invalid payment method" }, { status: 400 })
    }

    const netAmount = amount - fee

    // Here you would typically:
    // 1. Validate user token
    // 2. Create payment intent with payment processor (Stripe, PayPal, etc.)
    // 3. Save transaction to database
    // 4. Return payment URL or confirmation

    // Mock payment processing
    const transaction = {
      id: "txn_" + Date.now(),
      userId: "user_123", // Extract from token
      amount,
      fee,
      netAmount,
      paymentMethod,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    // Mock payment URLs for different methods
    let paymentUrl = null
    switch (paymentMethod) {
      case "card":
        paymentUrl = `https://checkout.stripe.com/pay/mock-session-${transaction.id}`
        break
      case "crypto":
        paymentUrl = `https://commerce.coinbase.com/checkout/${transaction.id}`
        break
      case "bank":
        // Bank transfer doesn't need external URL
        break
    }

    return NextResponse.json({
      success: true,
      message: "Deposit initiated successfully",
      transaction,
      paymentUrl,
    })
  } catch (error) {
    console.error("Deposit error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
