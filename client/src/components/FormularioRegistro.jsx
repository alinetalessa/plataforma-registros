
function FormularioRegistro({
  nome,
  setNome,
  email,
  setEmail,
  telefone,
  setTelefone,
  descricao,
  setDescricao,
  idade,
  setIdade,
  dataNascimento,
  setDataNascimento,
  aceitaTermos,
  setAceitaTermos,
  registroEditando,
  onSalvar,
  onCancelar
}) {
  function enviarFormulario(event) {
    event.preventDefault();
    onSalvar();
  }

  return (
    <div className="form-container">
      <div className="form-heading">
        <h2>{registroEditando ? "Editar registro" : "Novo cadastro"}</h2>
        <p>
          Preencha os campos abaixo com as informações do registro.
        </p>
      </div>

      <form onSubmit={enviarFormulario} className="register-form">
        <div className="form-group">
          <label htmlFor="nome">Nome completo</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite o nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="Digite o e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="telefone">Telefone</label>
          <input
            id="telefone"
            type="text"
            placeholder="Digite o telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            maxLength={20}
          />
        </div>

        <div className="form-group">
          <label htmlFor="idade">Idade</label>
          <input
            id="idade"
            type="number"
            placeholder="Digite sua idade"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            min="1"
            max="120"
          />
        </div>

        <div className="form-group">
          <label htmlFor="dataNascimento">Data de nascimento</label>
          <input
            id="dataNascimento"
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
          />
        </div>


        <div className="form-group">
          <label htmlFor="descricao">Descrição</label>
          <textarea
            id="descricao"
            placeholder="Escreva uma descrição..."
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows="4"
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={aceitaTermos}
              onChange={(e) => setAceitaTermos(e.target.checked)}
              required
            />
            Aceito os termos e condições
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-save">
            {registroEditando ? "Salvar alterações" : "Cadastrar"}
          </button>

          <button
            type="button"
            className="btn-cancel"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioRegistro;
