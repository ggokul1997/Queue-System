import { useState } from "react";

export default function QueueForm({ addToQueue }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !service) return;

    addToQueue(name, service);

    setName("");
    setService("");
  };

  return (
    <div className="rounded-lg border bg-white p-6">
      <h2 className="text-xl font-semibold mb-4">Add Customer</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-2 font-medium">Name</label>

          <input
            type="text"
            placeholder="Enter customer name"
            className="w-full border rounded-md p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Service</label>

          <select
            className="w-full border rounded-md p-2"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">Select Service</option>
            <option value="Service A">Service A</option>
            <option value="Payment">Payment</option>
            <option value="Consultation">Consultation</option>
          </select>
        </div>

        <button
          className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700"
          type="submit"
        >
          Add to Queue
        </button>
      </form>
    </div>
  );
}