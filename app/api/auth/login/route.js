import { NextResponse } from "next/server"

// Mock login - replace with actual MongoDB + bcrypt implementation
export async function POST(request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    // Mock user validation - in production, validate against MongoDB with bcrypt
    // const user = await User.findOne({ email })
    // const isValid = await bcrypt.compare(password, user.password)

    // Mock successful login
    const mockUser = {
      _id: "user_" + Date.now(),
      name: email.split("@")[0],
      email: email,
    }

    const mockToken = "jwt_" + Buffer.from(JSON.stringify({ userId: mockUser._id, email })).toString("base64")

    return NextResponse.json({
      user: mockUser,
      token: mockToken,
    })
  } catch (error) {
    return NextResponse.json({ message: "Login failed" }, { status: 500 })
  }
}
