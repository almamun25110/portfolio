interface ContactNotificationProps {
  name: string;

  email: string;

  message: string;
}

export function contactNotificationEmail({
  name,
  email,
  message,
}: ContactNotificationProps) {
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
              style="
                margin: 0;
                font-size: 24px;
              "
            >
              New Portfolio Message
            </h1>
          </div>

          <div style="padding: 24px;">
            <p>
              You received a new message from your portfolio website.
            </p>

            <hr />

            <p>
              <strong>Name:</strong>
              ${name}
            </p>

            <p>
              <strong>Email:</strong>
              ${email}
            </p>

            <h3>Message</h3>

            <div
              style="
                padding: 16px;
                background: #f4f4f5;
                border-radius: 8px;
                white-space: pre-wrap;
              "
            >
              ${message}
            </div>

            <p
              style="
                margin-top: 24px;
                color: #71717a;
                font-size: 14px;
              "
            >
              Reply directly to this email to contact the sender.
            </p>
          </div>
        </div>
      </body>
    </html>
  `;
}