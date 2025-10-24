"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp">("phone")
  const [loading, setLoading] = useState(false)
  const [generatedOtp, setGeneratedOtp] = useState("")
  const [message, setMessage] = useState("")
  const router = useRouter()

  const formatIndianPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "")

    if (cleaned.length === 0) return ""
    if (cleaned.length <= 5) return cleaned
    if (cleaned.length <= 10) return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5, 10)}`
  }

  const getPhoneDigits = (formattedPhone: string) => {
    return formattedPhone.replace(/\D/g, "").slice(-10)
  }

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const phoneDigits = getPhoneDigits(phone)
    if (phoneDigits.length !== 10) {
      setMessage("Please enter a valid 10-digit Indian phone number")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: `+91${phoneDigits}` }),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage("Failed to send OTP. Please try again.")
        setLoading(false)
        return
      }

      setGeneratedOtp(data.otp)
      setMessage(`✓ OTP sent to +91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)} | Demo OTP: ${data.otp}`)

      setTimeout(() => {
        setStep("otp")
        setLoading(false)
      }, 1500)
    } catch (error) {
      setMessage("Failed to send OTP. Please try again.")
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      if (otp === generatedOtp) {
        localStorage.setItem("userPhone", phone)
        setMessage("✓ Login successful!")

        setTimeout(() => {
          setLoading(false)
          router.push("/")
        }, 1000)
      } else {
        setMessage("❌ Invalid OTP. Please try again.")
        setLoading(false)
      }
    } catch (error) {
      setMessage("Verification failed. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">❤️</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Helpify</h1>
          <p className="text-muted-foreground mt-2">Connect. Help. Transform.</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-lg">
          {step === "phone" ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Welcome Back</h2>
                <p className="text-muted-foreground">Enter your Indian phone number to get started</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">Phone Number</label>
                <Input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(formatIndianPhoneNumber(e.target.value))}
                  className="text-lg"
                  required
                />
                <p className="text-xs text-muted-foreground">Enter your 10-digit Indian mobile number</p>
              </div>

              {message && (
                <div
                  className={`p-3 rounded-lg text-sm ${message.includes("✓") ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"}`}
                >
                  {message}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                disabled={loading || getPhoneDigits(phone).length !== 10}
              >
                {loading ? "Sending OTP..." : "Send Verification Code"}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Verify Your Number</h2>
                <p className="text-muted-foreground">Enter the 6-digit code sent to {phone}</p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">Verification Code</label>
                <Input
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  maxLength={6}
                  className="text-center text-2xl tracking-widest"
                  required
                />
                <p className="text-xs text-muted-foreground">Check your SMS for the code</p>
              </div>

              {message && (
                <div
                  className={`p-3 rounded-lg text-sm ${message.includes("✓") ? "bg-green-500/10 text-green-600" : "bg-red-500/10 text-red-600"}`}
                >
                  {message}
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                disabled={loading || otp.length !== 6}
              >
                {loading ? "Verifying..." : "Verify & Login"}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full bg-transparent"
                onClick={() => {
                  setStep("phone")
                  setOtp("")
                  setMessage("")
                }}
              >
                Change Phone Number
              </Button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            By logging in, you agree to our Terms of Service and Privacy Policy
          </div>
        </Card>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-lg p-6 border border-border">
          <h3 className="font-semibold text-foreground mb-3">Why Helpify?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Connect with people in your community</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Respond to urgent needs instantly</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>100% transparent and verified</span>
            </li>
          </ul>
        </div>

        {/* Demo Info */}
        <div className="mt-4 text-center text-xs text-muted-foreground bg-background/50 p-3 rounded-lg">
          <p>Demo Mode: OTP will be displayed after sending. Use any 10-digit Indian number.</p>
        </div>
      </div>
    </div>
  )
}
