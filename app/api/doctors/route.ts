import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Doctor from "../../../models/doctor"; 

export async function GET() {
  try {
    await dbConnect();
    
    // .findOne({}) gets the first record
    // .sort({ _id: 1 }) ensures it is the oldest (first created) entry
    const doctor = await Doctor.findOne({}).sort({ _id: 1 });

    if (!doctor) {
      return NextResponse.json({ message: "No doctor found" }, { status: 404 });
    }

    return NextResponse.json(doctor);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch doctor" }, { status: 500 });
  }
}