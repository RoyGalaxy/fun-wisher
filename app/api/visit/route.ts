import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: Request) {
  try {
    const client = await clientPromise;
    const db = client.db("myDatabase");   // replace with your DB name
    const collection = db.collection("visits");

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if(userId === null) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    // Find and update a single counter document
    const result = await collection.findOneAndUpdate(
      { userId }, // use a fixed ID for global counter
      { $inc: { count: 1 } }, // increment count by 1
      { upsert: true, returnDocument: "after" }
    );

    if(!result) {
      return NextResponse.json({ error: "Failed to update counter" }, { status: 500 });
    }

    return NextResponse.json({ visits: result.count ?? 1 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update counter" }, { status: 500 });
  }
}