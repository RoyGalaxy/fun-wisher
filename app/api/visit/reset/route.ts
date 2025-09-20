import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("userId"); // ?userId=alex123

    if (!id) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("myDatabase");
    const collection = db.collection("visits");

    await collection.updateOne(
      { userId: id },
      { $set: { count: 0 } },
      { upsert: true }
    );

    return NextResponse.json({ message: `Counter reset for ${id}` });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to reset counter" }, { status: 500 });
  }
}
