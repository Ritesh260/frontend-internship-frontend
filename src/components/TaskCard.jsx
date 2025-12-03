export default function TaskCard({ task, handleDelete }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex justify-between items-start">
      <div>
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        <p className="text-gray-600 mt-1">{task.description}</p>
      </div>
      <button
        onClick={() => handleDelete(task._id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors font-semibold"
      >
        Delete
      </button>
    </div>
  );
}
