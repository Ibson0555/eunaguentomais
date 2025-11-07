import React, { useState } from "react";

function TarefaForm({ adicionarTarefa }) {
    const [texto, setTexto] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!texto.trim()) return;
        adicionarTarefa(texto);
        setTexto("");
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="Adicionar nova tarefa"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            />
            <button type="submit">Adicionar</button>
        </form>
    );
};

export default TarefaForm;