"use client"
import { use, useEffect, useState } from "react"
import React from 'react'

const Username = ({ params }) => {
    // unwrap params Promise first
    const { username } = use(params)

    // this will hold the data we saved from dashboard
    const [profile, setProfile] = useState(null)

    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        const fetchProfile = async () => {
            console.log("1. fetching profile for username:", username)
            
            try {
                const response = await fetch(`/api/profile/${username}`)
                console.log("2. response status:", response.status)

                const data = await response.json()
                console.log("3. data received:", data)
                if (!response.ok) {
                    console.log("4. response not ok, setting notFound")

                    setNotFound(true)
                    return
                }

                
                setProfile(data)
                console.log("5. profile set successfully")


            } catch (error) {
                console.error("failed to fetch profile:", error)
                setNotFound(true)
            }
        }

        fetchProfile()
    }, [username])

    if (notFound) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white bg-gray-950">
                <div className="text-center">
                    <h1 className="text-3xl font-bold mb-2">404</h1>
                    <p className="text-gray-400">No profile found for @{username}</p>
                </div>
            </div>
        )
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white bg-gray-950">
                Loading...
            </div>
        )
    }


    return (
        <>
            {/* Cover image from dashboard */}
            <div className="cover w-full bg-red-50 relative">
                <img
                    className="object-cover w-full h-87.5"
                    src={profile.coverpic || "https://via.placeholder.com/1200x350"}
                    alt="cover"
                />

                {/* Profile image from dashboard, positioned over cover */}
                <div className="absolute -bottom-20 right-[46%] border-white border-2 rounded-full">
                    <img
                        className="rounded-full"
                        width={150}
                        height={150}
                        src={profile.profilepic || "https://via.placeholder.com/150"}
                        alt="profile"
                    />
                </div>
            </div>

            <div className='info flex justify-center items-center my-24 mb-32 flex-col gap-2'>
                <div className='font-bold text-lg'>
                    @{username}
                </div>

                <div>
                    Creating Animated art for VTT's
                </div>

                <div>
                    9,719 members ,82 posts ,$15,450/release
                </div>
                <div className='payment flex gap-3 w-[80%]'>

                    <div className='supporters w-1/2 bg-slate-900 rounded-lg text-white p-10'>
                        {/* Show list of all the supporters as a leaderboard */}
                        <h2 className='text-2xl font-bold my-5'>Supporters</h2>

                        <ul>
                            <li className='my-2'>Shubham donated $30 with a message ""</li>
                            <li className='my-2'>Shubham donated $30 with a message ""</li>
                            <li className='my-2'>Shubham donated $30 with a message ""</li>
                        </ul>
                    </div>

                    <div className='makePayment w-1/2 bg-slate-900 rounded-lg text-white p-10'>
                        <h2 className='text-2xl font-bold my-5'>Make a Payment</h2>

                        <div className='flex gap-2 flex-col'>
                            {/* input for name and message */}
                            <div>
                                <input type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Name' />
                            </div>

                            <input type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Message' />

                            <input type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Amount' />

                            <button
                                type="button"
                                className='text-white bg-linear-to-br from-purple-900 to-blue-900 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2'
                            >
                                Pay
                            </button>

                            {/* Or choose from these amounts */}
                            <div className='flex gap-2 mt-5'>
                                <button className='bg-slate-800 p-3 rounded-lg'>Pay $10</button>
                                <button className='bg-slate-800 p-3 rounded-lg'>Pay $20</button>
                                <button className='bg-slate-800 p-3 rounded-lg'>Pay $30</button>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </>
    )
}

export default Username