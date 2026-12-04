import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const adminEmail =
      process.env.ADMIN_NOTIFICATION_EMAIL || "bookings@thegrowtech.in";

    // 📩 সুন্দর ইমেইল টেমপ্লেট
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #0b1120; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto;">
        <h2 style="color: #38bdf8; margin-top: 0;">🚀 New Client Booking Alert!</h2>
        <p style="color: #94a3b8; font-size: 14px;">Someone just submitted a service request on Grow Tech Computer Solutions website.</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px; background: #1e293b; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Client Name</td>
            <td style="padding: 10px 14px; color: #ffffff; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.name || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Phone / WhatsApp</td>
            <td style="padding: 10px 14px; color: #38bdf8; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.phone || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Requested Service</td>
            <td style="padding: 10px 14px; color: #a855f7; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.service ? String(data.service).toUpperCase() : "GENERAL"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Issue / Task</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">${data.packageName || "General"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Estimated Price</td>
            <td style="padding: 10px 14px; color: #4ade80; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.price || "Discussion"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Booking & Est. Time</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">${data.assignedDay || "Today"} · ${data.assignedSlot || "Est. Within 2 Days"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Location</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">
              ${data.location || "N/A"} 
              ${data.mapsLink ? `(<a href="${data.mapsLink}" style="color: #38bdf8;">View Map</a>)` : ""}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px;">Additional Notes</td>
            <td style="padding: 10px 14px; color: #e2e8f0; font-size: 13px;">${data.message || "None"}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 12px; background: rgba(56, 189, 248, 0.1); border-left: 4px solid #38bdf8; font-size: 12px; color: #cbd5e1;">
          ⚡ <strong>Grow Tech Team:</strong> Call or WhatsApp the client promptly to confirm the booking.
        </div>
      </div>
    `;

    // 🚀 Resend দিয়ে ইমেইল পাঠানো
    if (process.env.RESEND_API_KEY) {
      const { error } = await resend.emails.send({
        from: "Grow Tech Bookings <noreply@thegrowtech.in>",
        to: [adminEmail],
        subject: `🚨 New Booking: ${data.name || "Client"} (${data.service || "Service"})`,
        html: emailHtml,
      });

      if (error) {
        console.error("Resend Email Error:", error);
        return NextResponse.json(
          { error: "Failed to send email notification" },
          { status: 500 },
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking Notification System Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
