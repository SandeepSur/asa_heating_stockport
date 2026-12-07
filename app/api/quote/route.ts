import { NextResponse } from "next/server";

interface QuotePayload {
  name?: string;
  phone?: string;
  address?: string;
  postcode?: string;
  service?: string;
  preferredDate?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuotePayload;
    const name = body.name?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const address = body.address?.trim() ?? "";
    const postcode = body.postcode?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const preferredDate = body.preferredDate?.trim() || null;

    if (
      name.length < 2 ||
      phone.replace(/\D/g, "").length < 10 ||
      address.length < 5 ||
      postcode.length < 3 ||
      !service
    ) {
      return NextResponse.json(
        { error: "Please complete your name, phone number, address, postcode and service." },
        { status: 400 }
      );
    }

    // TODO: Connect email provider (e.g. Resend / Postmark), CRM, or webhook here.
    // Example:
    // await fetch(process.env.QUOTE_WEBHOOK_URL!, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ name, phone, address, postcode, service, preferredDate, receivedAt: new Date().toISOString() }),
    // });

    return NextResponse.json(
      {
        ok: true,
        message: "Quote request received",
        reference: `ASA-${Date.now().toString().slice(-6)}`,
        preferredDate,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
