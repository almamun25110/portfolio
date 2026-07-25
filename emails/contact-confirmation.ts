interface ContactConfirmationProps {
  name: string;
}

export function contactConfirmationEmail({
  name,
}: ContactConfirmationProps) {
  return `
    <!DOCTYPE html>
    <html>
      <body
        style="
          margin: 0;
          padding: 0;
          background: #f4f4f5;
          font-family: Arial, sans-serif;
        "
      >
        <div
          style="
            max-width: 600px;
            margin: 40px auto;
            background: #ffffff;
            border-radius: 12px;
            overflow: hidden;
          "
        >
          <div
            style="
              padding: 24px;
              background: #18181b;
              color: #ffffff;
            "
          >
            <h1
              style="margin: 0;"
            >
              Thanks for reaching out!
            </h1>
          </div>

          <div style="padding: 24px;">
            <p>
              Hi ${name},
            </p>

            <p>
              Thanks for contacting me through my portfolio website.
            </p>

            <p>
              I have received your message and will get back to you as soon as possible.
            </p>

            <p>
              Best regards,
            </p>

            <p>
              Your Name
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}