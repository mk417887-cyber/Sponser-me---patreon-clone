// app/mypages/page.js
"use client"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function MyPages() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [myProfiles, setMyProfiles] = useState([])

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push('/login')
        }
    }, [status, router])

    useEffect(() => {
        if (!session?.user?.name) return

        const fetchMyProfiles = async () => {
            try {
                const response = await fetch("/api/profile")
                const allProfiles = await response.json()

                // filter profiles belonging to logged in user
                const mine = allProfiles.filter(p =>
                    p.ownerName === session.user.name ||
                    (session.user.email && p.ownerEmail === session.user.email)
                )

                setMyProfiles(mine)
            } catch (error) {
                console.error("failed to fetch profiles:", error)
            }
        }

        fetchMyProfiles()
    }, [session])

    const handleDelete = async (username) => {

        // ask user to confirm before deleting
        const confirmed = confirm(`Are you sure you want to delete @${username}? This cannot be undone.`)
        if (!confirmed) return
    
        try {
            const response = await fetch(`/api/profile/${username}`, {
                method: "DELETE"
            })
    
            const data = await response.json()
    
            if (!response.ok) {
                alert(data.error || "Failed to delete")
                return
            }
    
            console.log("deleted:", data.message)
    
            // remove deleted profile from state so UI updates instantly
            // without needing to refetch from MongoDB
            setMyProfiles(prev => prev.filter(p => p.username !== username))
    
        } catch (error) {
            console.error("delete failed:", error)
            alert("Failed to delete, please try again")
        }
    }

    
    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center text-white bg-gray-950">
                Loading...
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-950 text-white p-10">
            <h1 className="text-3xl font-bold mb-2">Your Pages</h1>
            <p className="text-gray-400 mb-10">All creator pages linked to {session?.user?.name}</p>

            {/* no profiles yet */}
            {myProfiles.length === 0 && (
                <div className="text-center text-gray-500 mt-20">
                    <p className="text-xl">No pages found</p>
                    <p className="text-sm mt-2">You have not created any pages yet</p>
                    <button
                        onClick={() => router.push('/dashboard')}
                        className="mt-6 bg-purple-700 hover:bg-purple-800 text-white px-6 py-2.5 rounded-lg text-sm font-medium"
                    >
                        Create your first page
                    </button>
                </div>
            )}

            {/* profile cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myProfiles.map((profile) => (
                    <div
                        key={profile.username}
                        className="bg-slate-900 rounded-xl overflow-hidden"
                    >
                        {/* cover image */}
                        <div className="relative h-32 bg-slate-800">
                            <img
                                src={profile.coverpic || "https://via.placeholder.com/400x128"}
                                alt="cover"
                                className="w-full h-full object-cover"
                            />
                            {/* profile image */}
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

                        {/* info */}
                        <div className="pt-12 pb-6 px-4">
                            <p className="font-bold text-lg">@{profile.username}</p>
                            <p className="text-gray-400 text-sm mt-1">
                                {profile.bio || "No bio yet"}
                            </p>

                            <div className="flex gap-2 mt-4">
                                {/* visit page */}
                                <button
                                    onClick={() => router.push(`/${profile.username}`)}
                                    className="flex-1 bg-purple-700 hover:bg-purple-800 text-white text-sm font-medium py-2 rounded-lg transition-all"
                                >
                                    Visit Page
                                </button>

                                {/* edit page — you can wire this to dashboard later */}
                                <button
                                    onClick={() => router.push(`/dashboard`)}
                                    className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium py-2 rounded-lg transition-all"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(profile.username)}
                                    className="flex-1 bg-red-700 hover:bg-red-800 text-white text-sm font-medium py-2 rounded-lg transition-all"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}