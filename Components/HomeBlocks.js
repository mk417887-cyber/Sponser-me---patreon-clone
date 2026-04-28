// components/HomeBlocks.js
"use client"
import { useRouter } from "next/navigation"

export default function HomeBlocks() {
    const router = useRouter()

    return (
        <div className="flex gap-5 justify-around">

            <div
                onClick={() => router.push('/dashboard')}
                className="item space-y-3 flex flex-col items-center justify-center border border-slate-700 rounded-xl p-6 hover:border-purple-500 hover:bg-slate-900 transition-all duration-300 cursor-pointer"
            >
                <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/man.gif" alt="" />
                <p className="font-bold text-center">Create your page</p>
                <p className="text-center text-gray-400 text-sm">Set up your creator profile in seconds and start receiving support</p>
            </div>

            <div
                onClick={() => router.push('/contribute')}
                className="item space-y-3 flex flex-col items-center justify-center border border-slate-700 rounded-xl p-6 hover:border-purple-500 hover:bg-slate-900 transition-all duration-300 cursor-pointer"
            >
                <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/coin.gif" alt="" />
                <p className="font-bold text-center">Accept payments</p>
                <p className="text-center text-gray-400 text-sm">Get paid directly by your fans with no middleman and no hidden fees</p>
            </div>

            <div className="item space-y-3 flex flex-col items-center justify-center border border-slate-700 rounded-xl p-6 hover:border-purple-500 hover:bg-slate-900 transition-all duration-300">
                <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/group.gif" alt="" />
                <p className="font-bold text-center">Grow your community</p>
                <p className="text-center text-gray-400 text-sm">Build a loyal base of supporters who believe in your work</p>
            </div>

        </div>
    )
}