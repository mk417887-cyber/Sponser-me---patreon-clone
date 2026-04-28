// app/api/profile/route.js
import connectDB from "@/lib/mongodb"
import Profile from "@/models/Profile"
import { NextResponse } from "next/server"

// GET /api/profile — get all profiles
export async function GET() {
    await connectDB()

    const profiles = await Profile.find({})
    return NextResponse.json(profiles)
}

export async function DELETE(request, { params }) {
    try {
        await connectDB()
        const { username } = await params
        console.log("deleting profile:", username)

        const deleted = await Profile.findOneAndDelete({ username })

        if (!deleted) {
            return NextResponse.json({ error: "Profile not found" }, { status: 404 })
        }

        return NextResponse.json({ message: "Profile deleted successfully" })

    } catch (error) {
        console.error("delete error:", error)
        return NextResponse.json({ error: "Server error" }, { status: 500 })
    }
}

// POST /api/profile — save a new profile
export async function POST(request) {
    await connectDB()

    const body = await request.json()

    // check if username already exists
    const existing = await Profile.findOne({ username: body.username })
    if (existing) {
        return NextResponse.json(
            { error: "Username already taken" },
            { status: 400 }
        )
    }

    const profile = await Profile.create(body)
    return NextResponse.json(profile, { status: 201 })
}