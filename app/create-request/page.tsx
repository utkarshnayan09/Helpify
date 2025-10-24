"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function CreateRequestPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "food",
    location: "",
    urgency: "medium",
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const userPhone = localStorage.getItem("userPhone") || "Unknown"
    const newRequest = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      category: formData.category as "food" | "medical" | "shelter" | "other",
      location: formData.location,
      urgency: formData.urgency as "low" | "medium" | "high",
      createdAt: "just now",
      author: userPhone.slice(-4), // Show last 4 digits
      authorPhone: userPhone,
      responses: 0,
    }

    // Get existing requests from localStorage
    const existingRequests = JSON.parse(localStorage.getItem("requests") || "[]")
    const updatedRequests = [newRequest, ...existingRequests]
    localStorage.setItem("requests", JSON.stringify(updatedRequests))

    setTimeout(() => {
      setLoading(false)
      router.push("/")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                ←
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-lg">❤️</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">Post a Request</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Request Title *</label>
              <Input
                type="text"
                name="title"
                placeholder="e.g., Blood Type A+ Needed"
                value={formData.title}
                onChange={handleChange}
                required
                className="text-base"
              />
              <p className="text-xs text-muted-foreground">Be clear and specific about what you need</p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Description *</label>
              <textarea
                name="description"
                placeholder="Provide details about your request, why you need help, and any specific requirements..."
                value={formData.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-muted-foreground">
                The more details you provide, the better helpers can assist
              </p>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="food">Food & Essentials</option>
                <option value="medical">Emergency & Medical</option>
                <option value="shelter">Accident & Shelter</option>
                <option value="other">Specialized Assistance</option>
              </select>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Location *</label>
              <Input
                type="text"
                name="location"
                placeholder="e.g., Downtown Hospital, Main Street"
                value={formData.location}
                onChange={handleChange}
                required
                className="text-base"
              />
              <p className="text-xs text-muted-foreground">Helpers will see approximate distance from their location</p>
            </div>

            {/* Urgency */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-foreground">Urgency Level *</label>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low - Can wait a few days</option>
                <option value="medium">Medium - Needed within 24 hours</option>
                <option value="high">High - Urgent, needed ASAP</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  Cancel
                </Button>
              </Link>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={loading || !formData.title || !formData.description || !formData.location}
              >
                {loading ? "Posting..." : "Post Request"}
              </Button>
            </div>
          </form>
        </Card>

        {/* Info Box */}
        <Card className="mt-8 p-6 bg-accent/5 border-accent/20">
          <h3 className="font-semibold text-foreground mb-3">Tips for a Great Request</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Be specific about what you need and why</li>
            <li>• Include any relevant details (quantities, preferences, deadlines)</li>
            <li>• Choose the correct category for better visibility</li>
            <li>• Mark urgency accurately so helpers can prioritize</li>
            <li>• Be prepared to respond quickly to helpers</li>
          </ul>
        </Card>
      </main>
    </div>
  )
}
