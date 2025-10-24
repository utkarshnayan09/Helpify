"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface RequestDetail {
  id: string
  title: string
  description: string
  category: "food" | "medical" | "shelter" | "other"
  location: string
  urgency: "low" | "medium" | "high"
  createdAt: string
  author: string
  authorPhone: string
  responses: number
  fullDescription: string
}

const categoryColors = {
  food: "bg-amber-100 text-amber-800",
  medical: "bg-red-100 text-red-800",
  shelter: "bg-blue-100 text-blue-800",
  other: "bg-gray-100 text-gray-800",
}

const urgencyColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
}

export default function RequestDetailPage({ params }: { params: { id: string } }) {
  const [showContact, setShowContact] = useState(false)
  const [userPhone, setUserPhone] = useState("")

  // Mock request data
  const request: RequestDetail = {
    id: params.id,
    title: "Blood Type A+ Needed",
    description: "Emergency blood donation needed for surgery tomorrow",
    category: "medical",
    location: "Downtown Hospital, 2 miles away",
    urgency: "high",
    createdAt: "2 hours ago",
    author: "Sarah M.",
    authorPhone: "+1234567890",
    responses: 3,
    fullDescription:
      "My father needs emergency surgery tomorrow morning and the hospital is running low on blood type A+. We are desperately looking for donors who can help. The donation process is quick and safe. If you can help, please contact me as soon as possible. Every donation can save a life.",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="mb-4">
              ←
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-lg">❤️</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">Request Details</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Request Card */}
            <Card className="p-8">
              {/* Badges */}
              <div className="flex gap-2 mb-4">
                <Badge className={categoryColors[request.category]}>
                  {request.category.charAt(0).toUpperCase() + request.category.slice(1)}
                </Badge>
                <Badge className={urgencyColors[request.urgency]}>
                  {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
                </Badge>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-bold text-foreground mb-4">{request.title}</h1>

              {/* Meta Info */}
              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>📍</span>
                  <span>{request.location}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span>🕐</span>
                  <span>Posted {request.createdAt}</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground mb-3">Details</h2>
                <p className="text-muted-foreground leading-relaxed">{request.fullDescription}</p>
              </div>

              {/* Responses */}
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{request.responses}</span> people have responded to
                  help with this request
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">About the Requester</h3>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-xl">👤</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{request.author}</p>
                  <p className="text-sm text-muted-foreground">Verified Member</p>
                </div>
              </div>

              {!showContact ? (
                <Button
                  onClick={() => setShowContact(true)}
                  className="w-full bg-primary hover:bg-primary/90 gap-2 mb-3"
                >
                  <span>💬</span>
                  Contact Requester
                </Button>
              ) : (
                <div className="space-y-3">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-2">Phone Number:</p>
                    <p className="font-mono text-foreground">{request.authorPhone}</p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full gap-2 bg-transparent"
                    onClick={() => (window.location.href = `tel:${request.authorPhone}`)}
                  >
                    <span>📞</span>
                    Call Now
                  </Button>
                </div>
              )}

              <Button variant="outline" className="w-full mt-3 bg-transparent">
                Report Request
              </Button>
            </Card>

            {/* Safety Tips */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="font-semibold text-blue-900 mb-3">Safety Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Meet in public places</li>
                <li>• Verify the person's identity</li>
                <li>• Trust your instincts</li>
                <li>• Report suspicious activity</li>
              </ul>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
