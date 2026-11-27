
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import ListaRegistros from "../components/ListaRegistros";

function Cadastros() {
  const navigate = useNavigate();

  const [registros, setRegistros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);

  async function buscarRegistros() {
    setCarregando(true);

    try {
      const resposta = await axios.get(
        `http://localhost:3000/api/registros?page=${pagina}`
      );

      setRegistros(resposta.data.registros);
      setTotalPaginas(resposta.data.paginacao.totalPaginas);
    } catch (erro) {
      console.error("Erro ao buscar registros:", erro);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarRegistros();
  }, [pagina]);

  async function excluirRegistro(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este registro?"
    );

    if (!confirmar) return;

    try {
      await axios.delete(`http://localhost:3000/api/registros/${id}`);
      await buscarRegistros();
    } catch (erro) {
      console.error("Erro ao excluir registro:", erro);
      alert(
        erro.response?.data?.message ||
        "Não foi possível excluir o registro."
      );
    }
  }

  function editarRegistro(registro) {
    navigate(`/editar/${registro.id}`);
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">R</span>
          <h2>Registros</h2>
        </div>

        <p className="menu-label">MENU PRINCIPAL</p>

        <nav className="sidebar-nav">
          <div className="nav-item" onClick={() => navigate("/")}>
            ▦ Visão geral
          </div>

          <div className="nav-item active">
            ▤ Cadastros
          </div>
        </nav>

        <div className="sidebar-footer">
          Plataforma de gerenciamento
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <p className="eyebrow">PAINEL ADMINISTRATIVO</p>
            <h1>Cadastros</h1>
          </div>

          <button
            className="btn-primary"
            onClick={() => navigate("/novo")}
          >
            + Novo cadastro
          </button>
        </header>

        <main className="content">
          <section className="records-section">
            <div className="section-heading">
              <div>
                <h2>Todos os registros</h2>
                <p>Consulte e gerencie seus cadastros.</p>
              </div>
            </div>

            <ListaRegistros
              registros={registros}
              carregando={carregando}
              onEditar={editarRegistro}
              onExcluir={excluirRegistro}
            />

            <div className="pagination">
              <button
                onClick={() => setPagina(pagina - 1)}
                disabled={pagina === 1 || carregando}
              >
                Anterior
              </button>

              <span>
                Página {pagina} de {totalPaginas}
              </span>

              <button
                onClick={() => setPagina(pagina + 1)}
                disabled={
                  pagina >= totalPaginas ||
                  carregando ||
                  totalPaginas === 0
                }
              >
                Próxima
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default Cadastros;
