
import { useEffect, useState } from "react";
import axios from "axios";

import "./App.css";

import ListaRegistros from "./components/ListaRegistros";
import FormularioRegistro from "./components/FormularioRegistro";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useNavigate } from "react-router-dom";
import NovoCadastro from "./pages/NovoCadastro";

import Cadastros from "./pages/Cadastros";

import EditarCadastro from "./pages/EditarCadastro";



function PainelPrincipal() {


  
const [registros, setRegistros] = useState([]);
const [carregando, setCarregando] = useState(true);

const [pagina, setPagina] = useState(1);
const [totalPaginas, setTotalPaginas] = useState(1);

const [mostrarFormulario, setMostrarFormulario] = useState(false);

const [nome, setNome] = useState("");
const [email, setEmail] = useState("");
const [descricao, setDescricao] = useState("");
const [telefone, setTelefone] = useState("");

const [atualizarLista, setAtualizarLista] = useState(0);

const [registroEditando, setRegistroEditando] = useState(null);

const [mensagem, setMensagem] = useState("");
const [tipoMensagem, setTipoMensagem] = useState("");

const [idade, setIdade] = useState("");
const [dataNascimento, setDataNascimento] = useState("");
const [aceitaTermos, setAceitaTermos] = useState(false);

const navigate = useNavigate();

  useEffect(() => {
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

    buscarRegistros();
  }, [pagina, atualizarLista]);

  
  
async function salvarRegistro() {
  try {
    const dadosRegistro = {
      nome,
      email,
      telefone,
      descricao,
      idade: idade === "" ? null : Number(idade),
      data_nascimento: dataNascimento || null,
      aceita_termos: aceitaTermos
    };

    if (registroEditando) {
      await axios.put(
        `http://localhost:3000/api/registros/${registroEditando.id}`,
        dadosRegistro
      );

      setMensagem("Registro atualizado com sucesso!");
      setTipoMensagem("success");

    } else {
      await axios.post(
        "http://localhost:3000/api/registros",
        dadosRegistro
      );

      setMensagem("Registro cadastrado com sucesso!");
      setTipoMensagem("success");
    }

    setNome("");
    setEmail("");
    setTelefone("");
    setDescricao("");
    setIdade("");
    setDataNascimento("");
    setAceitaTermos(false);

    setRegistroEditando(null);
    setMostrarFormulario(false);
    setPagina(1); 

    setAtualizarLista(valor => valor + 1);

  } catch (erro) {
    console.error("Erro ao salvar registro:", erro);
    console.log("Resposta do servidor:", erro.response?.data);

    setMensagem(
      erro.response?.data?.message ||
      "Não foi possível salvar o registro."
    );

    setTipoMensagem("error");
    console.log("Detalhes da validação:", erro.response?.data?.errors);
  }
}

 
  function editarRegistro(registro) {
    navigate(`/editar/${registro.id}`);
  }


  async function excluirRegistro(id) {
  const confirmar = window.confirm(
    "Tem certeza de que deseja excluir este registro?"
  );

  if (!confirmar) {
    return;
  }

  try {
    await axios.delete(
      `http://localhost:3000/api/registros/${id}`
    );

    setMensagem("Registro excluído com sucesso!");
    setTipoMensagem("success");

    setPagina(1);
    setAtualizarLista(valor => valor + 1);

  } catch (erro) {
    console.error("Erro ao excluir registro:", erro);

    setMensagem(
      erro.response?.data?.message ||
      "Não foi possível excluir o registro."
    );

    setTipoMensagem("error");
  }
}

  
  function novoCadastro() {
    setRegistroEditando(null);

    setNome("");
    setEmail("");
    setTelefone("");
    setDescricao("");
    setIdade("");
    setDataNascimento("");
    setAceitaTermos(false);

    setMostrarFormulario(true);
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
        <div className="nav-item active">▦ Visão geral</div>
        <div 
          className="nav-item"
          onClick={() => navigate("/Cadastros")}
        >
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
          <h1>Bem Vindo(a)</h1>
        </div>

        <button className="btn-primary"
          onClick={() => navigate("/novo")}>
          + Novo cadastro
        </button>
      </header>

      <main className="content">
        {mensagem && (
          <div className={`notification ${tipoMensagem}`}>
            {mensagem}
          </div>
        )}

        <section className="welcome-card">
          <p>Olá, Aline!</p>
          <h2>Gerencie seus registros</h2>
          <span>Organize e acompanhe seus cadastros em um só lugar.</span>
        </section>

        <section className="stats-grid">
          <article className="stat-card">
            <span>Registros nesta página</span>
            <strong>{registros.length}</strong>
            <small>Quantidade exibida atualmente</small>
          </article>
        </section>

        <section className="records-section">

          <div className="section-heading">
            <div>
              <h2>Registros cadastrados</h2>
              <p>Consulte, edite ou exclua seus registros.</p>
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
              disabled={pagina >= totalPaginas || carregando || totalPaginas === 0}
            >
              Próxima
            </button>
          </div>

        </section>

        {mostrarFormulario && (
          <section className="form-panel">
            <FormularioRegistro
              nome={nome}
              setNome={setNome}
              email={email}
              setEmail={setEmail}
              telefone={telefone}
              setTelefone={setTelefone}
              descricao={descricao}
              setDescricao={setDescricao}
              idade={idade}
              setIdade={setIdade}
              dataNascimento={dataNascimento}
              setDataNascimento={setDataNascimento}
              aceitaTermos={aceitaTermos}
              setAceitaTermos={setAceitaTermos}
              registroEditando={registroEditando}
              onSalvar={salvarRegistro}
              onCancelar={() => setMostrarFormulario(false)}
            />
          </section>
        )}

      </main>
    </div>
  </div>
);

}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PainelPrincipal />} />
        <Route path="/novo" element={<NovoCadastro />} />
        <Route path="/cadastros" element = {<Cadastros />}/>
        <Route path="/editar/:id" element={<EditarCadastro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
