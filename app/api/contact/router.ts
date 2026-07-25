import connectDB from "@/lib/dbConnect";
import User from "@/models/user";
import { sendEmail } from "@/helpers/mailer";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        await connectDB();
        const { name, email, password } = await request.json();
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: "User email already exists" }, { status: 400 });
        }

        const newUser = new User({ 
            name, 
            email, 
            password,
        });
        
        await newUser.save();
        await sendEmail({ email, emailType: "VERIFY", userId: newUser._id });

        return NextResponse.json({ message: "User created successfully" }, { status: 201 });
    } catch (error) {
        console.error("Error during user signup:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
};