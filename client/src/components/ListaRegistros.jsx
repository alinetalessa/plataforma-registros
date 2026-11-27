
function ListaRegistros({ registros, carregando, onEditar, onExcluir }) {
  if (carregando) {
    return <p className="loading">Carregando registros...</p>;
  }

  if (!registros || registros.length === 0) {
    return <p className="empty-message">Nenhum registro encontrado.</p>;
  }

  return (
    <div className="table-container">
      <table className="records-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {registros.map((registro) => (
            <tr key={registro.id}>
              <td>{registro.nome}</td>
              <td>{registro.email}</td>
              <td className="actions">
                <button
                  className="btn-edit"
                  onClick={() => onEditar(registro)}
                >
                  Editar
                </button>

                <button
                  className="btn-delete"
                  onClick={() => onExcluir(registro.id)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListaRegistros;
