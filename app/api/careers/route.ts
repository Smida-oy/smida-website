const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET;
const MAX_CV_BYTES = 3 * 1024 * 1024;

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const linkedin = String(form.get("linkedin") || "").trim();
    const role = String(form.get("role") || "").trim();
    const message = String(form.get("message") || "").trim();
    const cv = form.get("cv");

    if (!name || !email || !linkedin || !role || !message) {
      return Response.json(
        { error: "All text fields are required." },
        { status: 400 }
      );
    }

    if (!(cv instanceof File) || cv.size === 0) {
      return Response.json({ error: "CV upload is required." }, { status: 400 });
    }

    if (cv.size > MAX_CV_BYTES) {
      return Response.json(
        { error: "CV file is too large (max 3MB)." },
        { status: 400 }
      );
    }

    const cvBuffer = Buffer.from(await cv.arrayBuffer());
    const cvData = cvBuffer.toString("base64");

    if (!APPS_SCRIPT_URL || !APPS_SCRIPT_SECRET) {
      console.warn(
        "Apps Script not configured — careers application logged but not forwarded."
      );
      console.log("Careers application:", {
        name,
        email,
        linkedin,
        role,
        message,
        cvFileName: cv.name,
        cvSize: cv.size,
      });
      return Response.json({ success: true });
    }

    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: APPS_SCRIPT_SECRET,
        form: "careers",
        name,
        email,
        linkedin,
        role,
        message,
        cvData,
        cvType: cv.type || "application/octet-stream",
        cvFileName: cv.name || "cv",
      }),
      redirect: "follow",
    });

    const result = await res.json();
    if (result.error) {
      console.error("Apps Script error:", result.error);
      return Response.json(
        { error: "Failed to send application. Please try again." },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Careers form error:", err);
    return Response.json(
      { error: "Failed to send application. Please try again." },
      { status: 500 }
    );
  }
}
