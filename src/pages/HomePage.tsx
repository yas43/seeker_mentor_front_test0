import { useEffect, useState } from "react";
import {
  getMentors,
  getSeekers,
  deleteMentor,
  deleteSeeker,
  updateMentor,
  updateSeeker,
  requestMatch,
} from "../services/api";
import type { MentorDTO, SeekerDTO } from "../types/models";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [mentors, setMentors] = useState<MentorDTO[]>([]);
  const [seekers, setSeekers] = useState<SeekerDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingEntity, setEditingEntity] = useState<MentorDTO | SeekerDTO | null>(null);
  const [isMentorEdit, setIsMentorEdit] = useState<boolean>(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [mRes, sRes] = await Promise.all([getMentors(), getSeekers()]);
      setMentors(mRes.data);
      setSeekers(sRes.data);
    } catch (err) {
      console.error("Error loading data", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number, type: "mentor" | "seeker") => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;
    try {
      if (type === "mentor") await deleteMentor(id);
      else await deleteSeeker(id);
      setMessage(`${type} deleted successfully`);
      fetchData();
    } catch (err) {
      console.error(err);
      setMessage(`Error deleting ${type}`);
    }
  };

  const handleEdit = (item: MentorDTO | SeekerDTO, type: "mentor" | "seeker") => {
    setEditingEntity(item);
    setIsMentorEdit(type === "mentor");
  };

  const handleSaveEdit = async () => {
    if (!editingEntity) return;
    try {
      if (isMentorEdit && editingEntity.id) await updateMentor(editingEntity.id, editingEntity);
      else if (!isMentorEdit && editingEntity.id) await updateSeeker(editingEntity.id, editingEntity);
      setMessage("Updated successfully!");
      setEditingEntity(null);
      fetchData();
    } catch (err) {
      console.error(err);
      setMessage("Error saving changes");
    }
  };

  const handleRequestMatch = async (seekerId: number) => {
    try {
      const res = await requestMatch(seekerId);
      setMessage(res.data.message || "Match request sent!");
    } catch {
      setMessage("Error sending match request");
    }
  };

  if (loading) return <p className="p-6 text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Mentor–Seeker Dashboard</h1>
        <div className="space-x-3">
          <Link to="/mentor/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Register Mentor
          </Link>
          <Link to="/seeker/register" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            Register Seeker
          </Link>
        </div>
      </header>

      {message && <div className="mb-4 text-center text-blue-700">{message}</div>}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Mentors */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Mentors</h2>
          <div className="bg-white shadow rounded p-4">
            {mentors.length === 0 ? (
              <p>No mentors found.</p>
            ) : (
              <ul className="divide-y">
                {mentors.map((m) => (
                  <li key={m.id} className="py-3 flex justify-between items-center">
                    <div>
                      <p className="font-medium">{m.firstname} {m.lastname}</p>
                      <p className="text-sm text-gray-600">{m.email}</p>
                      <p className="text-sm text-gray-500">{m.languages?.join(", ")}</p>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => handleEdit(m, "mentor")} className="btn-blue text-sm px-2 py-1">Edit</button>
                      <button onClick={() => handleDelete(m.id!, "mentor")} className="bg-red-600 text-white text-sm px-2 py-1 rounded hover:bg-red-700">
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Seekers */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Seekers</h2>
          <div className="bg-white shadow rounded p-4">
            {seekers.length === 0 ? (
              <p>No seekers found.</p>
            ) : (
              <ul className="divide-y">
                {seekers.map((s) => (
                  <li key={s.id} className="py-3 flex justify-between items-center">
                    <div>
                      <p className="font-medium">{s.firstname} {s.lastname}</p>
                      <p className="text-sm text-gray-600">{s.email}</p>
                      <p className="text-sm text-gray-500">{s.languages?.join(", ")}</p>
                    </div>
                    <div className="space-x-2">
                      <button onClick={() => handleRequestMatch(s.id!)} className="btn-blue text-sm px-2 py-1">
                        Request Mentor
                      </button>
                      <button onClick={() => handleEdit(s, "seeker")} className="btn-blue text-sm px-2 py-1">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(s.id!, "seeker")} className="bg-red-600 text-white text-sm px-2 py-1 rounded hover:bg-red-700">
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Modal for Editing */}
      {editingEntity && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Edit {isMentorEdit ? "Mentor" : "Seeker"}</h3>
            <div className="space-y-3">
              <input
                className="input"
                placeholder="First Name"
                value={editingEntity.firstname}
                onChange={(e) => setEditingEntity({ ...editingEntity, firstname: e.target.value })}
              />
              <input
                className="input"
                placeholder="Last Name"
                value={editingEntity.lastname}
                onChange={(e) => setEditingEntity({ ...editingEntity, lastname: e.target.value })}
              />
              <input
                className="input"
                placeholder="Email"
                type="email"
                value={editingEntity.email}
                onChange={(e) => setEditingEntity({ ...editingEntity, email: e.target.value })}
              />
              <input
                className="input"
                placeholder="Phone"
                value={editingEntity.phone}
                onChange={(e) => setEditingEntity({ ...editingEntity, phone: e.target.value })}
              />
              <textarea
                className="input"
                placeholder="Description"
                value={editingEntity.description}
                onChange={(e) => setEditingEntity({ ...editingEntity, description: e.target.value })}
              />
            </div>
            <div className="flex justify-end mt-4 space-x-3">
              <button onClick={() => setEditingEntity(null)} className="bg-gray-300 px-3 py-2 rounded hover:bg-gray-400">
                Cancel
              </button>
              <button onClick={handleSaveEdit} className="btn-green">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
