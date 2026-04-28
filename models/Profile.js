// models/Profile.js
import mongoose from "mongoose"

const ProfileSchema = new mongoose.Schema({
    name: { type: String },
    username: { type: String, unique: true, required: true },
    email: { type: String },
    razorpayid: { type: String },
    razorpaysecret: { type: String },
    profilepic: { type: String },
    coverpic: { type: String },
    ownerName: { type: String },   // github display name
    ownerEmail: { type: String },  // github email
}, { timestamps: true })
//    ↑ automatically adds createdAt and updatedAt fields

// if model already exists use it, otherwise create it
// this prevents "Cannot overwrite model" error in Next.js
const Profile = mongoose.models.Profile || mongoose.model("Profile", ProfileSchema)

export default Profile