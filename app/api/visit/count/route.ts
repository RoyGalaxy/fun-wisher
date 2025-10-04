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

    const user = await collection.findOne(
      { userId: id }
    );

    if(!user) {
      return NextResponse.json({ error: "User no found!"}, {status: 404})
    }

    return NextResponse.json({ visits: user.count });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to Fetch count" }, { status: 500 });
  }
}
