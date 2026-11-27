import FormularioRegistro from "../components/FormularioRegistro";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";


function NovoCadastro() {

    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [telefone, setTelefone]= useState("");
    const [descricao, setDescricao] = useState("");
    const [idade, setIdade] = useState("");
    const [dataNascimento,  setDataNascimento] = useState("");
    const [aceitaTermos, setAceitaTermos] = useState(false);

    async function salvarRegistro() {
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
            await axios.post(
                "http://localhost:3000/api/registros",
                dadosRegistro
            );
            alert ("Registro cadastrado com sucesso!");
            navigate("/");  
        } catch (erro) {
            console.error("Erro ao cadastrar: ", erro.response?.data);
            alert(
                erro.response?.data?.message ||
                "Não foi possivel cadastrar o registro"
            );
        }        
    }

    return(
        <div className="form-panel">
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
                registroEditando={null}
                onSalvar={salvarRegistro}
                onCancelar={() => navigate("/")}
            />
        </div>
    );
}

export default NovoCadastro;