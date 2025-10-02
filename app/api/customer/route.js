import Customer from "@/models/Customer";

export async function GET(request) {
  try {
    const s = request.nextUrl.searchParams.get("s");
    if (s) {
      const rgx = new RegExp(s, "i");
      const customers = await Customer.find({
        $or: [{ name: rgx }, { memberNumber: Number(s) || -1 }],
      }).sort({ createdAt: -1 });
      return Response.json(customers, { status: 200 });
    }
    const customers = await Customer.find().sort({ createdAt: -1 });
    return Response.json(customers, { status: 200 });
  } catch (err) {
    return Response.json({ error: err?.message || "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (typeof body.interests === "string") {
      body.interests = body.interests.split(",").map(s => s.trim()).filter(Boolean);
    }
    await Customer.init();
    const doc = new Customer(body);
    await doc.save();
    return Response.json(doc, { status: 201 });
  } catch (err) {
    if (err?.code === 11000) {
      return Response.json({ error: "memberNumber must be unique" }, { status: 409 });
    }
    return Response.json({ error: err?.message || "Create failed" }, { status: 400 });
  }
}

export async function PUT(request) {
  const body = await request.json();
  const { _id, ...update } = body;
  const doc = await Customer.findByIdAndUpdate(_id, update, { new: true, runValidators: true });
  if (!doc) return new Response("Not found", { status: 404 });
  return Response.json(doc);
}
