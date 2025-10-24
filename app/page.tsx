"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface Request {
  id: number
  title: string
  description: string
  category: string
  location: string
  urgency: string
  responses: number
  userPhone?: string
  userName?: string
}

const Page = () => {
  const [requests, setRequests] = useState<Request[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userPhone, setUserPhone] = useState("")
  const [filteredCategory, setFilteredCategory] = useState("all")
  const router = useRouter()

  useEffect(() => {
    const storedRequests = localStorage.getItem("requests")
    if (storedRequests) {
      setRequests(JSON.parse(storedRequests))
    } else {
      const mockRequests = [
        {
          id: 1,
          title: "Need Blood Type A+",
          description: "Urgent blood donation needed for surgery",
          category: "Emergency & Medical",
          location: "Downtown Hospital, 2 miles away",
          urgency: "Critical",
          responses: 3,
        },
        {
          id: 2,
          title: "Hot Meals for Shelter",
          description: "Looking for prepared meals for homeless shelter",
          category: "Food & Essentials",
          location: "Central Shelter, 1.5 miles away",
          urgency: "High",
          responses: 5,
        },
        {
          id: 3,
          title: "Temporary Shelter Needed",
          description: "Family displaced after accident, need safe refuge",
          category: "Accident & Shelter",
          location: "Westside, 3 miles away",
          urgency: "High",
          responses: 2,
        },
        {
          id: 4,
          title: "Baby Formula Needed",
          description: "Urgent need for infant formula",
          category: "Food & Essentials",
          location: "East District, 1 mile away",
          urgency: "Critical",
          responses: 4,
        },
      ]
      setRequests(mockRequests)
      localStorage.setItem("requests", JSON.stringify(mockRequests))
    }

    const storedUserPhone = localStorage.getItem("userPhone")
    if (storedUserPhone) {
      setIsLoggedIn(true)
      setUserPhone(storedUserPhone)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("userPhone")
    setIsLoggedIn(false)
    setUserPhone("")
    router.push("/login")
  }

  const filteredRequests =
    filteredCategory === "all" ? requests : requests.filter((req) => req.category === filteredCategory)

  const categories = ["all", "Food & Essentials", "Emergency & Medical", "Accident & Shelter", "Specialized Assistance"]

  return (
    <div className="dark bg-slate-950 min-h-screen text-slate-50">
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-orange-500">🤝</div>
            <h1 className="text-2xl font-bold text-slate-50">Helpify</h1>
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <span className="text-sm text-slate-400">{userPhone}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => router.push("/login")}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition"
              >
                Login
              </button>
            )}
            {isLoggedIn && (
              <button
                onClick={() => router.push("/create-request")}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
              >
                + Post Request
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6 text-slate-50">Community Aid Requests</h2>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilteredCategory(cat)}
                className={`px-4 py-2 rounded-lg transition ${
                  filteredCategory === cat
                    ? "bg-orange-600 text-white"
                    : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Requests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (
              <div
                key={request.id}
                onClick={() => router.push(`/request/${request.id}`)}
                className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/20 transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-slate-50 flex-1">{request.title}</h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${
                      request.urgency === "Critical"
                        ? "bg-red-900 text-red-200"
                        : request.urgency === "High"
                          ? "bg-orange-900 text-orange-200"
                          : "bg-yellow-900 text-yellow-200"
                    }`}
                  >
                    {request.urgency}
                  </span>
                </div>

                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{request.description}</p>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span>📍</span>
                    <span>{request.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <span>🏷️</span>
                    <span>{request.category}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                  <span className="text-sm text-slate-400">{request.responses} responses</span>
                  <span className="text-orange-500 font-semibold">View →</span>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-slate-400 text-lg">No requests found in this category</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Page
