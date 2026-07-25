import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactSchema } from "@/lib/validations/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";
import { contactNotificationEmail } from "@/emails/contact-notification";

const resend = new Resend(
  process.env.RESEND_API_KEY
);

function getClientIp(request: Request) {
  const forwardedFor =
    request.headers.get("x-forwarded-for");

  return (
    forwardedFor?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function POST(request: Request) {
  try {
    // 1. Get client IP
    const ip = getClientIp(request);

    // 2. Check rate limit
    const rateLimit = checkRateLimit(ip);

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many requests. Please try again later.",
        },
        {
          status: 429,
        }
      );
    }

    // 3. Get request body
    const body = await request.json();

    // 4. Server-side validation
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid form data.",
          errors: result.error.flatten()
            .fieldErrors,
        },
        {
          status: 400,
        }
      );
    }

    // 5. Get validated data
    const {
      name,
      email,
      message,
      website,
    } = result.data;

    // 6. Honeypot spam protection
    if (website) {
      return NextResponse.json({
        success: true,
        message: "Message received.",
      });
    }

    // 7. Create email HTML
    const emailHtml =
      contactNotificationEmail({
        name,
        email,
        message,
      });

    // 8. Send email
    const { data, error } =
      await resend.emails.send({
        from:
          "Portfolio Contact <onboarding@resend.dev>",

          to: email,

        // to: [
        //   process.env.CONTACT_EMAIL!,
        // ],

        // replyTo: email,

        subject:
          `New Message from ${name}`,

        html: emailHtml,
      });

    // 9. Handle Resend error
    if (error) {
      console.error(
        "Resend Error:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Unable to send your message.",
        },
        {
          status: 500,
        }
      );
    }

    // 10. Success response
    return NextResponse.json(
      {
        success: true,
        message:
          "Message sent successfully.",
        data,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Contact API Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong. Please try again later.",
      },
      {
        status: 500,
      }
    );
  }
}