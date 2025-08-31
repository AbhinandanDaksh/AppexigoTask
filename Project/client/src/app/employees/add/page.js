
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function AddEmployeePage() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !department) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const token =localStorage.getItem("token")


      const res = await axios.post("http://localhost:5000/api/employees", {
        name,
        department,
      },{
        headers:{
          token:token
        }
      });
      console.log(res)

      if (res.data.success) {
        alert("Employee added successfully ");
        router.push("/employees"); 
      } else {
        alert(res.data.message || "Something went wrong ");
      }
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Server error while adding employee ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 shadow-md rounded w-96"
      >
        <h1 className="text-xl font-bold mb-4">Add Employee</h1>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 border p-2 rounded"
        />
        <select
        className="w-full border p-2 rounded mb-3"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        required
      >
        <option value="">Select Department</option>
        <option value="HR">HR</option>
        <option value="IT">IT</option>
        <option value="Finance">Finance</option>
      </select>
        <button
          type="submit"
          disabled={loading}
          className={`w-full ${
            loading ? "bg-gray-400" : "bg-green-500"
          } text-white py-2 rounded`}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}
