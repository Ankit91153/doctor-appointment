import { NextResponse } from "next/server";
import axios from "axios";

export async function GET() {
  try {
    const token = process.env.NEXT_PUBLIC_CALENDLY_TOKEN?.trim();
    if (!token) return NextResponse.json({ error: "Token missing" }, { status: 500 });

    // Get user info
    const userRes = await axios.get("https://api.calendly.com/users/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const userUri = userRes.data.resource.uri;

    // Get event types
    const eventsRes = await axios.get("https://api.calendly.com/event_types", {
      headers: { Authorization: `Bearer ${token}` },
      params: { user: userUri },
    });

    // Return only needed fields
    const eventTypes = eventsRes.data.collection.map((e: any) => ({
      uri: e.uri,
      name: e.name,
      duration: e.duration,
    }));

    return NextResponse.json(eventTypes);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.response?.data || error.message },
      { status: 500 }
    );
  }
}
