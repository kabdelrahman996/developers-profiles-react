import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const developers = [
  {
    id: 1,
    name: "Alice Johnson",
    title: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS"],
    isAvailable: true,
    image: "developer1.jpg",
  },
  {
    id: 2,
    name: "Michael Smith",
    title: "Backend Developer",
    skills: ["Node.js", "Express", "MongoDB"],
    isAvailable: false,
    image: "developer2.jpg",
  },
  {
    id: 3,
    name: "Sophia Lee",
    title: "Fullstack Developer",
    skills: ["React", "Node.js", "GraphQL"],
    isAvailable: true,
    image: "developer3.jpg",
  },
];

function App() {
  return (
    <>
      <Header />
      <DeveloperList />
    </>
  );
}

function Header() {
  return (
    <header>
      <h1>Developers List</h1>
    </header>
  );
}
function DeveloperList() {
  return (
    <div className="developer-list">
      {developers.map((developer) => (
        <DeveloperCard key={developer.id} developerObj={developer} />
      ))}
    </div>
  );
}

function DeveloperCard({ developerObj }) {
  console.log(developerObj);
  return (
    <div className="developer-card">
      <img src={developerObj.image} alt={developerObj.name} />
      <h2>{developerObj.name}</h2>
      <p>{developerObj.title}</p>
      <ul className="skills">
        {developerObj.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      {developerObj.isAvailable ? (
        <span className="available">✅ Open to work</span>
      ) : (
        <span className="not-available">❌ Not available</span>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
