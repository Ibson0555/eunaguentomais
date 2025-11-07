import React, { useState } from "react";
import TarefaForm from "./TarefaForm";
import "./App.css";

function TarefaItem({ texto }) {
  return <li>{texto}</li>;
}

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Aprender React" },
    { id: 2, texto: "Construir um CRUD" },
  ]);

  const adicionarTarefa = (texto) => {
    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
  };

 return (
  <div className="app">
    <h1>Minha Lista de Tarefas (CRUD)</h1>

    <TarefaForm adicionarTarefa={adicionarTarefa} />

    <ul>
      {tarefas.map((tarefas) => (

        <TarefaItem key={tarefas.id} texto={tarefas.texto} /> 
      ))}
    </ul>
  </div>
 );
}

export default App;