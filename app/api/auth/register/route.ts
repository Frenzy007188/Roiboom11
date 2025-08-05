import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, country, password, confirmPassword, referralCode, agreeTerms } = body

    // Validation
    if (!firstName || !lastName || !email || !phone || !country || !password || !confirmPassword) {
      return NextResponse.json({ error: "All required fields must be filled" }, { status: 400 })
    }

    if (password !== confirmPassword) {
      return NextResponse.json({ error: "Passwords do not match" }, { status: 400 })
    }

    if (!agreeTerms) {
      return NextResponse.json({ error: "You must agree to the terms and conditions" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Password strength validation
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters long" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Check if user already exists
    // 2. Hash the password
    // 3. Save user to database
    // 4. Send verification email
    // 5. Generate JWT token

    // Mock user creation
    const newUser = {
      id: Date.now(),
      firstName,
      lastName,
      email,
      phone,
      country,
      referralCode,
      createdAt: new Date().toISOString(),
      verified: false,
      balance: 0,
    }

    // Mock JWT token
    const token = "mock-jwt-token-" + Date.now()

    return NextResponse.json({
      success: true,
      message: "Registration successful",
      user: {
        id: newUser.id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
      },
      token,
    })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
