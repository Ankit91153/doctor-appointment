import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const eventType = searchParams.get("eventType");
    const date = searchParams.get("date");

    if (!eventType || !date) {
      return NextResponse.json({ error: "Missing params" }, { status: 400 });
    }

    const start_time = `${date}T04:30:00Z`;
    const end_time = `${date}T14:30:00Z`;

    const res = await axios.get(
      "https://api.calendly.com/event_type_available_times",
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_CALENDLY_TOKEN}`,
        },
        params: {
          event_type: eventType,
          start_time,
          end_time,
        },
      }
    );

    return NextResponse.json(res.data.collection);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.response?.data || err.message },
      { status: 500 }
    );
  }
}