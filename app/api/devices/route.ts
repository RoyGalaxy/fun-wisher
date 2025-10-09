import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: Request) {
  try {
    const client = await clientPromise;
    const db = client.db("myDatabase"); // replace with your DB name
    const collection = db.collection("devices");

    const userAgent = req.headers.get("user-agent") || "Unknown";
    
    // Extract OS & Browser (simple detection)
    const osMatch = userAgent.match(/\(([^)]+)\)/);
    const os = osMatch ? osMatch[1].split(";")[0] : "Unknown OS";

    const browserMatch = userAgent.match(/(Chrome|Firefox|Safari|Edge|Opera)/i);
    const browser = browserMatch ? browserMatch[0] : "Unknown Browser";

    const deviceId = `${os} ${browser}`; // unique per OS + browser

    // Increment or create record
    const result = await collection.findOneAndUpdate(
      { _id: deviceId as any },
      {
        $set: { device: deviceId },
        $inc: { count: 1 },
      },
      { upsert: true, returnDocument: "after" }
    );

    if(!result) return NextResponse.json({ error: "Device not found" }, { status: 404 });

    return NextResponse.json({
      device: deviceId,
      count: result.value?.count ?? 1,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to track device" }, { status: 500 });
  }
}
