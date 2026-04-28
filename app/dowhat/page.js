// app/dowhat/page.js
"use client"

import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
// import Dashboard from "@/Components/dashboard"

const options = [
  {
    id: "contribute",
    title: "Contribute to creators",
    description: "Support existing projects and help creators grow their work.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="#534AB7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    iconBg: "#EEEDFE",
    route: "/contribute",
  },
  {
    id: "create",
    title: "Create a page",
    description: "Set up your own creator page and start sharing your work.",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="#0F6E56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
    ),
    iconBg: "#E1F5EE",
    route: "/dashboard",
  },
]

export default function DoWhat() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16  bg-gray-50">
      <div className="w-full max-w-lg">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mx-auto mb-4">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </div>
          <p className="text-sm text-gray-500 mb-1">
            Signed in as <span className="font-medium text-gray-700">{session?.user?.name}</span>
          </p>
          <h1 className="text-2xl font-medium text-gray-900">What would you like to do?</h1>
        </div>

        {/* Choice cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => router.push(opt.route)}
              className="text-left bg-white border border-gray-200 rounded-xl p-6 
                         hover:border-gray-400 focus:outline-none focus:ring-2 
                         focus:ring-offset-2 focus:ring-gray-400 transition-all"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                style={{ backgroundColor: opt.iconBg }}
              >
                {opt.icon}
              </div>
              <p className="text-sm font-medium text-gray-900 mb-1">{opt.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{opt.description}</p>
            </button>
          ))}
        </div>

        {/* <p className="text-center text-xs text-gray-400">
          You can always change this later in settings.
        </p> */}

        {/* Sign out */}
        <div className="text-center mt-8">
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
          >
            Sign out
          </button>
        </div>

      </div>
    </div>
  )
}
