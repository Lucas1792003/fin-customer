"use client";
import { useEffect, useState } from "react";

export default function CustomerDetail({ params }) {
  const { id } = params;
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/customer/${id}`);
      if (res.ok) setCustomer(await res.json());
    })();
  }, [id]);

  if (!customer) return <div className="p-6">Loading…</div>;

  return (
    <div className="max-w-xl mx-auto p-6 space-y-2">
      <h1 className="text-2xl font-bold">Customer Detail</h1>
      <div className="border rounded p-4 space-y-1">
        <div><b>Name:</b> {customer.name}</div>
        <div><b>Date of Birth:</b> {customer.dateOfBirth ? customer.dateOfBirth.slice(0,10) : "-"}</div>
        <div><b>Member Number:</b> {customer.memberNumber}</div>
        <div><b>Interests:</b> {(customer.interests || []).join(", ")}</div>
        <div className="text-xs text-gray-500">ID: {customer._id}</div>
      </div>
    </div>
  );
}
