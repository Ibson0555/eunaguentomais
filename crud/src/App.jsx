import React, { useState } from "react";
import TarefaForm from "./TarefaForm";
import "./App.css";

function TarefaItem({ tarefa, editarTarefa, excluirTarefa }) {
  return (
    <li>
      <span>{tarefa.texto}</span>
      <div className="acoes">
        <button onClick={() => editarTarefa(tarefa)} className="btn-editar">
          Editar
        </button>
        <button onClick={() => excluirTarefa(tarefa.id)} className="btn-excluir">
          Excluir
        </button>
      </div>
    </li>
  );
}

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Aprender React" },
    { id: 2, texto: "Construir um CRUD" },
  ]);

  const [tarefaEditando, setTarefaEditando] = useState(null);

  const adicionarTarefa = (texto) => {
    const novaTarefa = {
      id: Date.now(), 
      texto: texto,
      concluida: false, 
    };

    setTarefas([...tarefas, novaTarefa]);
  };

  const atualizarTarefa = (id, novoTexto) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, texto: novoTexto } : tarefa
      )
    );
    setTarefaEditando(null); 
  };

  const excluirTarefa = (id) => {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id));
  };

  const editarTarefa = (tarefa) => {
    setTarefaEditando(tarefa);
  };

  return (
    <div className="app">
      <h1>Minha Lista de Tarefas (CRUD)</h1>

      <TarefaForm
        adicionarTarefa={adicionarTarefa}
        atualizarTarefa={atualizarTarefa}
        tarefaEditando={tarefaEditando}
        setTarefaEditando={setTarefaEditando}
      />

      <ul>
        {tarefas.map((tarefa) => (
          <TarefaItem
            key={tarefa.id}
            tarefa={tarefa}
            editarTarefa={editarTarefa}
            excluirTarefa={excluirTarefa}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;