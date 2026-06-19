import { useState } from "react";
import QueueForm from "./components/QueueForm";
import QueueCard from "./components/QueueCard";

export default function App() {
  const [queue, setQueue] = useState([
    {
      id: 1,
      name: "John Doe",
      service: "Consultation",
      status: "Waiting",
    },
  ]);

  const addToQueue = (name, service) => {
    const newEntry = {
      id: Date.now(),
      name,
      service,
      status: "Waiting",
    };

    setQueue((prev) => [...prev, newEntry]);
  };

  const removeFromQueue = (id) => {
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const updateStatus = (id) => {
    setQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Done" } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Queue Management System</h1>
        <p className="text-gray-600 mt-2">
          Manage customers and track their service status.
        </p>
      </header>

      <main>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4">
            <QueueForm addToQueue={addToQueue} />
          </div>

          <div className="col-span-8 rounded-lg bg-white border p-6">
            <h2 className="text-2xl font-semibold mb-5 border-b pb-2">
              Queue List
            </h2>

            <div className="space-y-4">
              {queue.length === 0 ? (
                <p className="text-gray-500">No customers in the queue.</p>
              ) : (
                queue.map((item) => (
                  <QueueCard
                    key={item.id}
                    item={item}
                    onDelete={removeFromQueue}
                    onDone={updateStatus}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}