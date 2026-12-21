const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET;

export async function POST(req: Request) {
  try {
    const { name, email, company, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!APPS_SCRIPT_URL || !APPS_SCRIPT_SECRET) {
      console.warn(
        "Apps Script not configured — contact form submission logged but not forwarded."
      );
      console.log("Contact form submission:", { name, email, company, message });
      return Response.json({ success: true });
    }

    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: APPS_SCRIPT_SECRET,
        form: "contact",
        name,
        email,
        company: company || "",
        message,
      }),
      redirect: "follow",
    });

    const result = await res.json();
    if (result.error) {
      console.error("Apps Script error:", result.error);
      return Response.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return Response.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
