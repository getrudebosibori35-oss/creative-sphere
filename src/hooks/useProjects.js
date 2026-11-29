import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    title: "Creative Brand Identity",
    category: "Branding",
    description: "A modern brand identity created for a growing business.",
    image: "https://images.unsplash.com/photo-1634942536790-2534e9c3e7a5?w=800"
  },
  {
    id: 2,
    title: "Modern Website Design",
    category: "Web Design",
    description: "A clean and responsive website for a digital company.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
  },
  {
    id: 3,
    title: "Social Media Campaign",
    category: "Marketing",
    description: "A creative social media campaign for a lifestyle brand.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800"
  },
  {
    id: 4,
    title: "Product Photography",
    category: "Photography",
    description: "Professional product photography for an online store.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
  }
];

export function useProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  function addProject(newProject) {
    const project = {
      ...newProject,
      id: Date.now()
    };

    setProjects((previousProjects) => [
      project,
      ...previousProjects
    ]);
  }

  return {
    projects,
    searchTerm,
    setSearchTerm,
    addProject
  };
}
