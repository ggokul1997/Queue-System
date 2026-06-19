export default function QueueCard({ item, onDelete, onDone }) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-gray-50 p-4 shadow-sm">
      <div>
        <h3 className="text-lg font-bold">{item.name}</h3>

        <p className="text-gray-700">
          <strong>Service:</strong> {item.service}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`font-semibold ${
              item.status === "Done"
                ? "text-green-600"
                : "text-yellow-600"
            }`}
          >
            {item.status}
          </span>
        </p>
      </div>

      <div className="flex gap-3">
        {item.status !== "Done" && (
          <button
            onClick={() => onDone(item.id)}
            className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Done
          </button>
        )}

        <button
          onClick={() => onDelete(item.id)}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}