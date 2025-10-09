import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { Document, WithId } from "mongodb";

interface DeviceDoc extends Document {
  _id: string;
  device: string;
  count: number;
}

export async function GET(req: Request) {
  try {
    const client = await clientPromise;
    const db = client.db("myDatabase"); // replace with your DB name
    const collection = db.collection<DeviceDoc>("devices");

    const userAgent = req.headers.get("user-agent") || "Unknown";

    // Extract OS & Browser (simple detection)
    const osMatch = userAgent.match(/\(([^)]+)\)/);
    const os = osMatch ? osMatch[1].split(";")[0] : "Unknown OS";

    const browserMatch = userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera)/i);
    const browser = browserMatch ? browserMatch[0] : "Unknown Browser";

    const deviceId = `${os} ${browser}`; // unique per OS + browser

    const result = await collection.findOneAndUpdate(
      { _id: deviceId }, // string _id, valid for this collection
      {
        $set: { device: deviceId },
        $inc: { count: 1 },
      },
      { upsert: true, returnDocument: "after" }
    );

    if(!result) return NextResponse.json({ error: "Device does not exists" }, { status: 404 });

    return NextResponse.json({
      device: deviceId,
      count: result.value?.count ?? 1,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to track device" }, { status: 500 });
  }
}
