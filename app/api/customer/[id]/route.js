import Customer from "@/models/Customer";

export async function GET(_req, { params }) {
  try {
    const doc = await Customer.findById(params.id);
    if (!doc) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(doc);
  } catch (e) {
    return Response.json({ error: e?.message || "Error" }, { status: 400 });
  }
}

export async function DELETE(_req, { params }) {
  try {
    const doc = await Customer.findByIdAndDelete(params.id);
    if (!doc) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ ok: true, id: params.id }, { status: 200 });
  } catch (e) {
    return Response.json({ error: e?.message || "Delete failed" }, { status: 400 });
  }
}
