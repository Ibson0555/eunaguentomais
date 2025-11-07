import React, { useState, useEffect } from "react";

function TarefaForm({
  adicionarTarefa,
  atualizarTarefa,
  tarefaEditando,
  setTarefaEditando,
}) {
  const [texto, setTexto] = useState("");

  useEffect(() => {
    if (tarefaEditando) {
      setTexto(tarefaEditando.texto);
    }
  }, [tarefaEditando]);

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!texto.trim()) return; 

    if (tarefaEditando) {
      atualizarTarefa(tarefaEditando.id, texto);
    } else {
      adicionarTarefa(texto);
    }

    setTexto("");
  };

  const cancelarEdicao = () => {
    setTarefaEditando(null);
    setTexto("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder={
          tarefaEditando ? "Editar tarefa" : "Adicionar nova tarefa"
        }

        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">
        {tarefaEditando ? "Atualizar" : "Adicionar"}
      </button>
      {tarefaEditando && (
        <button type="button" onClick={cancelarEdicao} className="btn-cancelar">
          Cancelar
        </button>
      )}
    </form>
  );
}

export default TarefaForm;