import { NextResponse } from "next/server"

// Mock register - replace with actual MongoDB + bcrypt implementation
export async function POST(request) {
  try {
    const { name, email, password } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Name, email, and password are required" }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 })
    }

    // Mock user creation - in production, hash password with bcrypt and save to MongoDB
    // const hashedPassword = await bcrypt.hash(password, 10)
    // const user = await User.create({ name, email, password: hashedPassword })

    const mockUser = {
      _id: "user_" + Date.now(),
      name: name,
      email: email,
    }

    const mockToken = "jwt_" + Buffer.from(JSON.stringify({ userId: mockUser._id, email })).toString("base64")

    return NextResponse.json({
      user: mockUser,
      token: mockToken,
    })
  } catch (error) {
    return NextResponse.json({ message: "Registration failed" }, { status: 500 })
  }
}
