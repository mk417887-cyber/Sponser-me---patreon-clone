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