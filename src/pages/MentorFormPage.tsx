import { useState } from "react";
import { createMentor } from "../services/api";
import type { MentorDTO, AvailabilityDTO } from "../types/models";
import { useNavigate } from "react-router-dom";

export default function MentorFormPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<MentorDTO>({
    firstname: "",
    lastname: "",
    gender: "",
    email: "",
    username: "",
    password: "",
    address: "",
    phone: "",
    description: "",
    languages: [],
    availabilities: [],
  });

  const [languageInput, setLanguageInput] = useState("");
  const [availability, setAvailability] = useState<AvailabilityDTO>({
    day: "",
    availableFrom: "",
    availableTo: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // 🧠 Update form fields
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 🗣️ Add language to list
  const handleAddLanguage = () => {
    if (languageInput.trim() && !formData.languages.includes(languageInput)) {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, languageInput.trim()],
      }));
      setLanguageInput("");
    }
  };

  const handleRemoveLanguage = (lang: string) => {
    setFormData(prev => ({
      ...prev,
      languages: prev.languages.filter(l => l !== lang),
    }));
  };

  // ⏰ Add availability
  const handleAddAvailability = () => {
    if (availability.day && availability.availableFrom && availability.availableTo) {
      setFormData(prev => ({
        ...prev,
        availabilities: [...prev.availabilities, availability],
      }));
      setAvailability({ day: "", availableFrom: "", availableTo: "" });
    }
  };

  const handleRemoveAvailability = (index: number) => {
    setFormData(prev => ({
      ...prev,
      availabilities: prev.availabilities.filter((_, i) => i !== index),
    }));
  };

  // 📡 Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await createMentor(formData);
      setMessage("Mentor registered successfully!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("Error registering mentor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="w-full max-w-3xl bg-white shadow rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center">Mentor Registration</h2>

        {message && <p className="text-center mb-4 text-blue-700">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <input name="firstname" placeholder="First Name" className="input" value={formData.firstname} onChange={handleChange} required />
            <input name="lastname" placeholder="Last Name" className="input" value={formData.lastname} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <select name="gender" value={formData.gender} onChange={handleChange} className="input" required>
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
            <input name="email" placeholder="Email" type="email" className="input" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input name="username" placeholder="Username" className="input" value={formData.username} onChange={handleChange} required />
            <input name="password" placeholder="Password" type="password" className="input" value={formData.password} onChange={handleChange} required />
          </div>

          <input name="address" placeholder="Address" className="input" value={formData.address} onChange={handleChange} />
          <input name="phone" placeholder="Phone" className="input" value={formData.phone} onChange={handleChange} />

          <textarea name="description" placeholder="Short Description" className="input" rows={3} value={formData.description} onChange={handleChange} />

          {/* Languages Section */}
          <div>
            <label className="block font-medium mb-1">Languages</label>
            <div className="flex gap-2">
              <input
                placeholder="Add language (e.g. English)"
                className="input flex-grow"
                value={languageInput}
                onChange={(e) => setLanguageInput(e.target.value)}
              />
              <button type="button" onClick={handleAddLanguage} className="btn-blue">
                Add
              </button>
            </div>
            <div className="flex flex-wrap mt-2 gap-2">
              {formData.languages.map((lang) => (
                <span key={lang} className="px-2 py-1 bg-blue-100 rounded-full text-sm">
                  {lang}{" "}
                  <button type="button" onClick={() => handleRemoveLanguage(lang)} className="text-red-500 ml-1">
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Availability Section */}
          <div>
            <label className="block font-medium mb-1">Availability</label>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={availability.day}
                onChange={(e) => setAvailability({ ...availability, day: e.target.value })}
                className="input"
              >
                <option value="">Day</option>
                {["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"].map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <input
                type="time"
                value={availability.availableFrom}
                onChange={(e) => setAvailability({ ...availability, availableFrom: e.target.value })}
                className="input"
              />
              <input
                type="time"
                value={availability.availableTo}
                onChange={(e) => setAvailability({ ...availability, availableTo: e.target.value })}
                className="input"
              />
            </div>
            <button type="button" onClick={handleAddAvailability} className="btn-blue mt-2">
              Add Availability
            </button>

            <ul className="mt-2">
              {formData.availabilities.map((a, idx) => (
                <li key={idx} className="text-sm bg-gray-100 p-2 rounded flex justify-between items-center">
                  <span>{a.day}: {a.availableFrom} - {a.availableTo}</span>
                  <button type="button" onClick={() => handleRemoveAvailability(idx)} className="text-red-600">✕</button>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center">
            <button type="submit" disabled={loading} className="btn-green">
              {loading ? "Submitting..." : "Register Mentor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* Tailwind helper classes (can go in index.css for reuse)
-------------------------------------------------- */
