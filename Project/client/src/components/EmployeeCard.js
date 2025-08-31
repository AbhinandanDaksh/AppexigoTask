"use client";

export default function EmployeeCard({ employee, onEdit, onDelete }) {
  return (
    <div className="border p-4 rounded shadow flex justify-between items-center">
      <div>
        <h3 className="font-bold">{employee.name}</h3>
        <p>{employee.email}</p>
        <p className="text-sm text-gray-500">{employee.department}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(employee._id)}
          className="bg-yellow-400 px-3 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(employee._id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
