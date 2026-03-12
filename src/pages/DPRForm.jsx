import { useState } from "react";
import { useNavigate } from "react-router-dom";
import projects from "../data/projects";

function DPRForm() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    projectId: "",
    date: "",
    weather: "",
    description: "",
    workers: "",
    photos: [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 3) {
      alert("Maximum 3 photos allowed");
      return;
    }

    setFormData({
      ...formData,
      photos: files,
    });
  };

  const validateForm = () => {

    let newErrors = {};

    if (!formData.projectId) {
      newErrors.projectId = "Please select a project";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.weather) {
      newErrors.weather = "Weather is required";
    }

    if (!formData.description) {
      newErrors.description = "Work description is required";
    }

    if (!formData.workers) {
      newErrors.workers = "Worker count is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!validateForm()) return;

    console.log("Submitted DPR:", formData);

    alert("DPR submitted successfully!");

    navigate("/projects");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">

      <button
        onClick={() => navigate("/projects")}
        className="mb-4 text-blue-500"
      >
        ← Back to Projects
      </button>

      <h2 className="text-xl font-semibold mb-4">
        Daily Progress Report
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Project Dropdown */}

        <select
          name="projectId"
          className="border p-2 w-full"
          onChange={handleChange}
        >
          <option value="">Select Project</option>

          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}

        </select>

        {errors.projectId && (
          <p className="text-red-500 text-sm">{errors.projectId}</p>
        )}

        {/* Date */}

        <input
          type="date"
          name="date"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        {errors.date && (
          <p className="text-red-500 text-sm">{errors.date}</p>
        )}

        {/* Weather */}

        <select
          name="weather"
          className="border p-2 w-full"
          onChange={handleChange}
        >
          <option value="">Select Weather</option>
          <option>Sunny</option>
          <option>Cloudy</option>
          <option>Rainy</option>
        </select>

        {errors.weather && (
          <p className="text-red-500 text-sm">{errors.weather}</p>
        )}

        {/* Description */}

        <textarea
          name="description"
          placeholder="Work Description"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description}</p>
        )}

        {/* Worker Count */}

        <input
          type="number"
          name="workers"
          placeholder="Worker Count"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        {errors.workers && (
          <p className="text-red-500 text-sm">{errors.workers}</p>
        )}

        {/* Photo Upload */}

        <input
          type="file"
          multiple
          onChange={handlePhotoUpload}
        />

        {/* Image Preview */}

        <div className="flex gap-2 mt-2">

          {formData.photos.map((photo, index) => (

            <img
              key={index}
              src={URL.createObjectURL(photo)}
              alt="preview"
              className="w-20 h-20 object-cover rounded"
            />

          ))}

        </div>

        {/* Submit */}

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          Submit DPR
        </button>

      </form>

    </div>
  );
}

export default DPRForm;