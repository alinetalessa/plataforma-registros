
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import FormularioRegistro from "../components/FormularioRegistro";

function EditarCadastro() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [descricao, setDescricao] = useState("");
  const [idade, setIdade] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [aceitaTermos, setAceitaTermos] = useState(false);

  const [carregando, setCarregando] = useState(true);
  const [registroEditando, setRegistroEditando] = useState(null);

  useEffect(() => {
    async function buscarRegistro() {
      try {
        const resposta = await axios.get(
          `http://localhost:3000/api/registros/${id}`
        );

        const registro = resposta.data.registro ?? resposta.data;

        setRegistroEditando(registro);
        setNome(registro.nome || "");
        setEmail(registro.email || "");
        setTelefone(registro.telefone || "");
        setDescricao(registro.descricao || "");
        setIdade(registro.idade ?? "");
        setDataNascimento(
          registro.data_nascimento
            ? String(registro.data_nascimento).slice(0, 10)
            : ""
        );
        setAceitaTermos(Boolean(registro.aceita_termos));
      } catch (erro) {
        console.error("Erro ao buscar registro:", erro);
        alert("Não foi possível carregar esse cadastro.");
        navigate("/cadastros");
      } finally {
        setCarregando(false);
      }
    }

    buscarRegistro();
  }, [id, navigate]);

  async function salvarAlteracoes() {
    const dadosRegistro = {
      nome,
      email,
      telefone,
      descricao,
      idade: idade === "" ? null : Number(idade),
      data_nascimento: dataNascimento || null,
      aceita_termos: aceitaTermos
    };

    try {
      await axios.put(
        `http://localhost:3000/api/registros/${id}`,
        dadosRegistro
      );

      alert("Cadastro atualizado com sucesso!");
      navigate("/cadastros");
    } catch (erro) {
      console.error("Erro ao atualizar cadastro:", erro);
      alert(
        erro.response?.data?.message ||
        "Não foi possível atualizar o cadastro."
      );
    }
  }

  if (carregando) {
    return <p className="loading">Carregando cadastro...</p>;
  }

  if (!registroEditando) {
    return null;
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
        <div
          className="nav-item"
          onClick={() => navigate("/")}
        >
          ▦ Visão geral
        </div>

        <div
          className="nav-item active"
          onClick={() => navigate("/cadastros")}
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
          <h1>Editar cadastro</h1>
        </div>
      </header>

      <main className="content">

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
            onSalvar={salvarAlteracoes}
            onCancelar={() => navigate("/cadastros")}
          />
        </section>
      </main>
    </div>
  </div>
);
}

export default EditarCadastro;
