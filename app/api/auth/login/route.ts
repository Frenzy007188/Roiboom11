import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, rememberMe } = body

    // Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Find user in database by email
    // 2. Compare hashed password
    // 3. Generate JWT token
    // 4. Update last login timestamp

    // Mock authentication
    const mockUsers = [
      { id: 1, email: "demo@investpro.com", password: "password123", name: "Demo User" },
      { id: 2, email: "john@example.com", password: "password123", name: "John Doe" },
    ]

    const user = mockUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Mock JWT token
    const token = "mock-jwt-token-" + user.id + "-" + Date.now()

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
      token,
      expiresIn: rememberMe ? "30d" : "24h",
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
