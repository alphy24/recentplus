import { NextRequest, NextResponse } from "next/server";
import { submitContactForm } from "@/lib/wordpress";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot spam check
    if (body.website_url_confirm) {
      return NextResponse.json({ success: true, message: "Thank you!" });
    }

    // Validate required fields
    const { name, email, service, message } = body;
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const result = await submitContactForm(body);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
