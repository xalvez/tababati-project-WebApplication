import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { firstName, password } = await req.json();

    console.log(`--- DEBUG: Login attempt for Name: ${firstName} ---`);

    // 1. AUTO-SEED: Ensure this user exists for your test
    await Doctor.findOneAndUpdate(
      { firstName: "Majdi" }, 
      { 
        firstName: "Majdi", 
        lastName: "Amin", 
        password: "password123", 
        gender: "MALE" 
      },
      { upsert: true }
    );

    // 2. Find doctor by Name
    const doctor = await Doctor.findOne({ firstName: firstName });

    if (!doctor) {
      return NextResponse.json({ message: "Name not found" }, { status: 401 });
    }

    // 3. Check Password
    if (doctor.password !== password) {
      return NextResponse.json({ message: "Incorrect password" }, { status: 401 });
    }

    // 4. Create 10-second token
    const access_token = jwt.sign(
      { id: doctor._id },
      process.env.JWT_ACCESS_SECRET!,
      { expiresIn: "10s" }
    );

    const refresh_token = jwt.sign(
      { id: doctor._id },
      process.env.JWT_REFRESH_SECRET!,
      { expiresIn: "7d" }
    );

    return NextResponse.json({
      access_token,
      refresh_token,
      doctor: {
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        gender: doctor.gender
      }
    });
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}