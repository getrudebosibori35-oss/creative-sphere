import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    image: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onAddProject({
      ...formData,
      image: formData.image.trim() ||
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
    });

    setFormData({
      title: "",
      category: "",
      description: "",
      image: ""
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Project Name</label>

      <input
        id="title"
        name="title"
        type="text"
        placeholder="Enter project name"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <label htmlFor="category">Project Category</label>

      <select
        id="category"
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
      >
        <option value="">Select a category</option>
        <option value="Branding">Branding</option>
        <option value="Web Design">Web Design</option>
        <option value="Photography">Photography</option>
        <option value="Marketing">Marketing</option>
        <option value="Graphic Design">Graphic Design</option>
      </select>

      <label htmlFor="description">Project Description</label>

      <textarea
        id="description"
        name="description"
        placeholder="Describe your project"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label htmlFor="image">Project Image URL (optional)</label>

      <input
        id="image"
        name="image"
        type="url"
        placeholder="Paste an image URL"
        value={formData.image}
        onChange={handleChange}
      />

      <button type="submit">
        Add Project +
      </button>
    </form>
  );
}

export default ProjectForm;
