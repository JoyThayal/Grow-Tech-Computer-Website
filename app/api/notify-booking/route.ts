import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const adminEmail =
      process.env.ADMIN_NOTIFICATION_EMAIL || "bookings@thegrowtech.in";

    // 📩 ১. তোমাদের (Admin) জন্য ইমেইল টেমপ্লেট (Computer Solutions ব্যাজ সহ)
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #0b1120; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto;">
        <div style="display: inline-block; background: rgba(6, 182, 212, 0.15); border: 1px solid #06b6d4; color: #67e8f9; font-size: 11px; font-weight: bold; padding: 4px 10px; border-radius: 999px; letter-spacing: 0.5px; margin-bottom: 12px;">
          💻 GROW TECH COMPUTER SOLUTIONS
        </div>
        <h2 style="color: #38bdf8; margin-top: 0;">🚀 New Computer / Cyber Booking Alert!</h2>
        <p style="color: #94a3b8; font-size: 14px;">Someone just submitted a service request on <strong>computersolutions.thegrowtech.in</strong>.</p>
        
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
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Email</td>
            <td style="padding: 10px 14px; color: #ffffff; font-size: 13px; border-bottom: 1px solid #334155;">${data.email || "N/A"}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; color: #94a3b8; font-size: 13px; border-bottom: 1px solid #334155;">Requested Service</td>
            <td style="padding: 10px 14px; color: #22d3ee; font-weight: bold; font-size: 13px; border-bottom: 1px solid #334155;">${data.service ? String(data.service).toUpperCase() : "GENERAL"}</td>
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
          ⚡ <strong>Grow Tech Computer Team:</strong> Reply directly to this email or call/WhatsApp the client promptly to confirm the booking.
        </div>
      </div>
    `;

    // 📩 ২. কাস্টমারের (Client) জন্য অটো-কনফার্মেশন টেমপ্লেট
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #0b1120; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto;">
        <h2 style="color: #38bdf8; margin-top: 0;">✅ Service Booking Confirmed!</h2>
        <p style="color: #e2e8f0; font-size: 14px;">Hi <strong>${data.name || "there"}</strong>,</p>
        <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">
          Thank you for choosing <strong>Grow Tech Computer Solutions</strong>! We have received your booking for <strong>${data.packageName || data.service || "Computer / Cyber Service"}</strong>. Our team will get in touch with you shortly.
        </p>

        <div style="margin-top: 20px; padding: 14px; background: #1e293b; border-radius: 8px; border-left: 4px solid #06b6d4; font-size: 13px; color: #cbd5e1;">
          💬 <strong>Need to share documents or additional details?</strong><br/>
          Simply <strong>reply directly to this email</strong> and we will receive it right away!
        </div>

        <p style="color: #64748b; font-size: 12px; margin-top: 24px;">
          Warm regards,<br/>
          <strong style="color: #ffffff;">Grow Tech Computer Solutions</strong> · Madhyamgram, Kolkata<br/>
          <a href="https://computersolutions.thegrowtech.in" style="color: #38bdf8; text-decoration: none;">computersolutions.thegrowtech.in</a>
        </p>
      </div>
    `;

    // 🚀 Resend দিয়ে ইমেইল পাঠানো
    if (process.env.RESEND_API_KEY) {
      const emailTasks = [
        // ১) তোমাদের ইনবক্সে নোটিফিকেশন (Reply চাপলে কাস্টমারকে যাবে)
        resend.emails.send({
          from: "Grow Tech Computer <noreply@thegrowtech.in>",
          to: [adminEmail],
          ...(data.email ? { replyTo: data.email } : {}),
          subject: `💻 [Computer Solutions] New Booking: ${data.name || "Client"} (${data.service || "Service"})`,
          html: emailHtml,
        }),
      ];

      // ২) কাস্টমার ইমেইল দিলে তার কাছে কনফার্মেশন মেইল (কাস্টমার Reply চাপলে bookings@thegrowtech.in-এ আসবে)
      if (data.email) {
        emailTasks.push(
          resend.emails.send({
            from: "Grow Tech Computer <bookings@thegrowtech.in>",
            to: [data.email],
            replyTo: "bookings@thegrowtech.in",
            subject: `✅ Booking Confirmation — Grow Tech Computer Solutions`,
            html: clientEmailHtml,
          }),
        );
      }

      const results = await Promise.allSettled(emailTasks);
      if (results[0].status === "rejected" || results[0].value.error) {
        console.error("Resend Admin Email Error:", results[0]);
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
