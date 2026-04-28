"use client"
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession, signIn, signOut } from "next-auth/react"

const Dashboard = () => {
    const { data: session, status } = useSession()
    const router = useRouter()

    // don't render anything while session is still loading
    

    const [form, setform] = useState({
        username: "",
        email: "",
        name: "",
        coverpic: "",
        profilepic: "",
        razorpayid: "",
        razorpaysecret: "",
    })
    
    
    useEffect(() => {
        if (!session) {
            router.push('/login') // ✅ condition inside useEffect 
        }
    }, [session, router])
    
    if (status === "loading") {
        return (
            <div className="min-h-screen flex items-center justify-center text-white bg-gray-950">
                Loading...
            </div>
        )
    }
    if (!session) {
        return null
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }


    // when save is clicked, store data and go to their page
    const handleSave = async () => {
      
     if (!form.username.trim()) {
      alert("Please enter a username")
      return
    }

    const cleanUsername = form.username.trim().toLowerCase().replace(/\s+/g, "")
   

    try {
        const response =  await fetch("/api/profile", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...form,
                username: cleanUsername,
                ownerName: session.user.name,
                ownerEmail: session.user.email || "",
            })
        })

        const data =  await response.json()

        if (!response.ok) {
            // username taken or other error from API
            alert(data.error || "Something went wrong")
            return
        }

        console.log("saved to MongoDB:", data)
        router.push(`/${cleanUsername}`)

    } catch (error) {
        console.error("save failed:", error)
        alert("Failed to save, please try again")
    }
}





    return (
        <>
            <div className='container mx-auto py-5 px-6 '>
                <h1 className='text-center my-5 text-3xl font-bold'>Create your own page </h1>
                <h4 className='text-center my-5  '>*Fill all the details carefully</h4>

                <form className="max-w-2xl mx-auto" >

                    <div className='my-2'>
                        <label htmlFor="name" className="block mb-2 text-sm font-medium text-black">Name</label>
                        <input value={form.name ? form.name : ""} onChange={handleChange} type="text" name='name' id="name" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>
                    {/* input for email */}
                    <div className="my-2">
                        <label htmlFor="email" className="block mb-2 text-sm font-medium text-black">Email</label>
                        <input value={form.email ? form.email : ""} onChange={handleChange} type="email" name='email' id="email" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>
                    {/* input forusername */}
                    <div className='my-2'>
                        <label htmlFor="username" className="block mb-2 text-sm font-medium text-black">Username</label>
                        <input value={form.username ? form.username : ""} onChange={handleChange} type="text" name='username' id="username" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>
                    {/* input for profile picture of input type text */}
                    <div className="my-2">
                        <label htmlFor="profilepic" className="block mb-2 text-sm font-medium text-black">Profile Picture url</label>
                        <input value={form.profilepic ? form.profilepic : ""} placeholder="https://..." onChange={handleChange} type="text" name='profilepic' id="profilepic" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>

                    {/* input for cover pic  */}
                    <div className="my-2">
                        <label htmlFor="coverpic" className="block mb-2 text-sm font-medium text-black ">Cover Picture url</label>
                        <input value={form.coverpic ? form.coverpic : ""} placeholder="https://..." onChange={handleChange} type="text" name='coverpic' id="coverpic" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>
                    {/* input razorpay id */}
                    <div className="my-2">
                        <label htmlFor="razorpayid" className="block mb-2 text-sm font-medium text-black">Razorpay Id</label>
                        <input /*value={form.razorpayid ? form.razorpayid : ""} */ onChange={handleChange} type="text" name='razorpayid' id="razorpayid" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>
                    {/* input razorpay secret */}
                    <div className="my-2">
                        <label htmlFor="razorpaysecret" className="block mb-2 text-sm font-medium text-black">Razorpay Secret</label>
                        <input /*value={form.razorpaysecret ? form.razorpaysecret : ""}*/ onChange={handleChange} type="text" name='razorpaysecret' id="razorpaysecret" className="block w-full p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                    </div>

                    {/* Submit Button  */}
                    <div className="my-6">
                        <button onClick={handleSave} className="block w-full p-2 text-black bg-blue-500 rounded-lg hover:bg-blue-600 focus:ring-blue-500 focus:ring-4 focus:outline-none   dark:focus:ring-blue-800 font-medium text-sm">Save</button>
                    </div>
                </form>


            </div>

        </>
    )

}

export default Dashboard