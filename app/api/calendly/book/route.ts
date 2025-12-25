import { NextResponse } from "next/server";

const CALENDLY_API = "https://api.calendly.com";
const API_KEY = process.env.NEXT_PUBLIC_CALENDLY_TOKEN;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      phone,
      reason,
      eventTypeUri,
      startTime,
      duration
    } = body;

    const res = await fetch(
      `${CALENDLY_API}/event_types/${eventTypeUri.split("/").pop()}/invitees`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          invitee: {
            name,
            email,
            questions_and_answers: [
              { question: "Phone", answer: phone },
              { question: "Reason", answer: reason },
            ],
          },
          start_time: startTime,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Booking failed" }, { status: 500 });
  }
}
