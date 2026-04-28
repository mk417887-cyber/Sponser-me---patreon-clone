// components/DoWhatButton.js
"use client"

import { useRouter } from "next/navigation"

export default function DoWhatButton() {
  const router = useRouter()

  return (
    <button
      onClick={() => router.push("/dowhat")}
      className="flex items-center gap-2 bg-black text-white mb-6 px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
        stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      Create or Contribute
    </button>
  )
}