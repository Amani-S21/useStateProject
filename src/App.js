import { useState } from "react";

export default function App() {
  const [nom, setNom] = useState("");
  const [postnom, setPostnom] = useState("");

  const [newname, setNewName] = useState("Amani");
  const [newLastname, setNewLastName] = useState("Tunga");

  function handleSubmit(e) {
    e.preventDefault();
    setNewName(nom);
    setNewLastName(postnom);
    setNom("");
    setPostnom("");
  }

  return (
    <div>
      <Affichage nom={newname} postnom={newLastname} />
      <Form nom={nom} postnom={postnom} setNom={setNom} setPostnom={setPostnom} handleSubmit={handleSubmit}/>
    </div>
  );
}

function Affichage({ nom, postnom }) {
  return (
    <h2>Hello {nom} {postnom} !</h2>
  );
}

function Form({ nom, postnom, setNom, setPostnom, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Entrer le nom" value={nom} onChange={(e) => setNom(e.target.value)}/>
      <input placeholder="Entrer le post nom" value={postnom} onChange={(e) => setPostnom(e.target.value)}/>
      <button>Soumettre</button>
    </form>
  );
}