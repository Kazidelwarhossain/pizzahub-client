import { headers } from "next/headers";
import { auth } from "../../../lib/auth";

export async function POST(req) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("image");

  if (!file || typeof file === "string") {
    return Response.json({ message: "No image provided" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return Response.json({ message: "Only image files are allowed" }, { status: 400 });
  }
  if (file.size > 5 * 1024 * 1024) {
    return Response.json({ message: "Image must be under 5MB" }, { status: 400 });
  }

  try {
    const body = new FormData();
    body.append("image", file);
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
      { method: "POST", body }
    );
    const json = await res.json();
    const url = json?.data?.display_url || json?.data?.url;
    if (!res.ok || !url) throw new Error("ImgBB upload failed");
    return Response.json({ url });
  } catch {
    return Response.json({ message: "Image upload failed. Please try again." }, { status: 502 });
  }
}