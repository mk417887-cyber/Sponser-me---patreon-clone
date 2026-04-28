// app/contribute/page.js
"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function ContributePage() {
    const router = useRouter()
    const [profiles, setProfiles] = useState([])

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                const response = await fetch("/api/profile")
                const data = await response.json()
                setProfiles(data)
            } catch (error) {
                console.error("failed to fetch profiles:", error)
            }
        }
    
        fetchProfiles()
    }, [])

    // when a profile card is clicked, go to that username page
    const handleSelect = (username) => {
        router.push(`/${username}`)
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white p-10">
            <h1 className="text-3xl font-bold mb-2">Support a Creator</h1>
            <p className="text-gray-400 mb-10">Pick a creator you want to contribute to</p>

            {/* if no profiles saved yet */}
            {profiles.length === 0 && (
                <div className="text-center text-gray-500 mt-20">
                    <p className="text-xl">No creators found</p>
                    <p className="text-sm mt-2">No one has created a page yet</p>
                </div>
            )}

            {/* grid of profile cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                    <div
                        key={profile.username}
                        onClick={() => handleSelect(profile.username)}
                        className="bg-slate-900 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-purple-500 transition-all"
                    >
                        {/* cover image */}
                        <div className="relative h-32 bg-slate-800">
                            <img
                                src={profile.coverpic || "https://via.placeholder.com/400x128"}
                                alt="cover"
                                className="w-full h-full object-cover"
                            />

                            {/* profile image overlapping cover */}
                            <div className="absolute -bottom-8 left-4 border-2 border-slate-900 rounded-full">
                                <img
                                    src={profile.profilepic || "https://via.placeholder.com/60"}
                                    alt="profile"
                                    width={60}
                                    height={60}
                                    className="rounded-full object-cover"
                                />
                            </div>
                        </div>

                        {/* profile info */}
                        <div className="pt-12 pb-6 px-4">
                            <p className="font-bold text-lg">@{profile.username}</p>
                            <p className="text-gray-400 text-sm mt-1">
                                {profile.bio || "No bio yet"}
                            </p>
                            <button
                                onClick={() => handleSelect(profile.username)}
                                className="mt-4 w-full bg-purple-700 hover:bg-purple-800 text-white text-sm font-medium py-2 rounded-lg transition-all"
                            >
                                Contribute
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}