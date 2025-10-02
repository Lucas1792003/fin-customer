"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CustomerPage() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    memberNumber: "",
    interests: "",
  });
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAll = async (search = "") => {
  setLoading(true);
  const url = search ? `/api/customer?s=${encodeURIComponent(search)}` : "/api/customer";
  const res = await fetch(url);

  // Safely parse: handle empty or non-JSON responses
  const text = await res.text();
  let data = [];
  try {
    data = text ? JSON.parse(text) : [];
  } catch (e) {
    console.error("Bad JSON from", url, "status", res.status, "body:", text);
    alert(`Fetch failed (${res.status}). See console for details.`);
    data = [];
  }

  setList(Array.isArray(data) ? data : []);
  setLoading(false);
};


  useEffect(() => { fetchAll(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      dateOfBirth: form.dateOfBirth || undefined,
      memberNumber: Number(form.memberNumber),
      interests: form.interests, // server splits comma string
    };
    const res = await fetch("/api/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setForm({ name: "", dateOfBirth: "", memberNumber: "", interests: "" });
      fetchAll(q);
    } else {
      alert("Create failed");
    }
  };

  const remove = (id) => async () => {
    if (!confirm("Delete this customer?")) return;
    const res = await fetch(`/api/customer/${id}`, { method: "DELETE" });
    if (res.ok) fetchAll(q);
  };

  const editName = (id, current) => async () => {
    const name = prompt("New name", current);
    if (!name) return;
    await fetch("/api/customer", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _id: id, name }),
    });
    fetchAll(q);
  };

  const onSearch = (e) => {
    const v = e.target.value;
    setQ(v);
    fetchAll(v);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Customers</h1>

      <form onSubmit={submit} className="grid grid-cols-5 gap-2 items-end">
        <label className="col-span-1 text-sm">
          Name
          <input
            className="w-full border p-2 rounded"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </label>
        <label className="col-span-1 text-sm">
          Date of Birth
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={form.dateOfBirth}
            onChange={(e) =>
              setForm((f) => ({ ...f, dateOfBirth: e.target.value }))
            }
          />
        </label>
        <label className="col-span-1 text-sm">
          Member #
          <input
            type="number"
            required
            className="w-full border p-2 rounded"
            value={form.memberNumber}
            onChange={(e) =>
              setForm((f) => ({ ...f, memberNumber: e.target.value }))
            }
          />
        </label>
        <label className="col-span-1 text-sm">
          Interests (comma)
          <input
            className="w-full border p-2 rounded"
            value={form.interests}
            onChange={(e) =>
              setForm((f) => ({ ...f, interests: e.target.value }))
            }
          />
        </label>
        <button className="col-span-1 border rounded p-2">Add</button>
      </form>

      <div className="flex items-center gap-2">
        <input
          placeholder="Search by name or number..."
          className="border p-2 rounded w-full"
          value={q}
          onChange={onSearch}
        />
      </div>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <table className="w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-2 text-left">Name</th>
              <th className="p-2">DOB</th>
              <th className="p-2">#</th>
              <th className="p-2">Interests</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c._id} className="border-t">
                <td className="p-2">
                  <Link href={`/customer/${c._id}`} className="font-semibold">
                    {c.name}
                  </Link>
                </td>
                <td className="p-2">
                  {c.dateOfBirth ? c.dateOfBirth.slice(0, 10) : "-"}
                </td>
                <td className="p-2 text-center">{c.memberNumber}</td>
                <td className="p-2">{(c.interests || []).join(", ")}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={editName(c._id, c.name)}
                    className="border rounded px-2 py-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={remove(c._id)}
                    className="border rounded px-2 py-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!list.length && (
              <tr>
                <td colSpan="5" className="p-4 text-center">
                  No customers
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
