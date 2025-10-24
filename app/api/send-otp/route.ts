import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { phone } = await request.json()

    // Validate phone number
    const phoneDigits = phone.replace(/\D/g, "").slice(-10)
    if (phoneDigits.length !== 10) {
      return NextResponse.json({ error: "Invalid phone number" }, { status: 400 })
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString()

    // TODO: Integrate with SMS service (Twilio, AWS SNS, etc.)
    // Example with Twilio:
    // const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
    // await twilio.messages.create({
    //   body: `Your Helpify verification code is: ${otp}`,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: `+91${phoneDigits}`
    // })

    // For now, store OTP in memory (in production, use Redis or database)
    // This is a demo implementation
    console.log(`[v0] OTP for +91${phoneDigits}: ${otp}`)

    return NextResponse.json({
      success: true,
      otp: otp, // Remove this in production - only for demo
      message: `OTP sent to +91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`,
    })
  } catch (error) {
    console.error("OTP sending error:", error)
    return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 })
  }
}
