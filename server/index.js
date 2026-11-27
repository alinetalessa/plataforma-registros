
import express from "express";
import cors from "cors";
import pool from "./db.js";

import {
  validarRegistro,
  validarId
} from "./validators/registroValidator.js";

import { validar } from "./middlewares/validar.js";

const app = express();
const PORT = 3000;

// =====================================
// MIDDLEWARES GLOBAIS
// =====================================

app.use(cors());
app.use(express.json());

// =====================================
// TESTE DA API E DO BANCO DE DADOS
// =====================================

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await pool.query(`
    SELECT
      DATABASE() AS banco,
      @@hostname AS servidor,
      @@port AS porta,
      CONNECTION_ID() AS conexao,
      @@autocommit AS autocommit,
      @@transaction_isolation AS isolamento
  `);

    res.status(200).json({
      status: "ok",
      conexao: rows[0]
    });

    res.status(200).json({
      status: "ok",
      message: "API e MySQL funcionando",
      database: rows[0].database_connected === 1
    });

  } catch (error) {
    console.error("Erro ao conectar ao MySQL:", error.message);

    res.status(500).json({
      status: "error",
      message: "Erro na conexão com o banco de dados"
    });
  }
});

// =====================================
// LISTAR REGISTROS COM PAGINAÇÃO
// =====================================

app.get("/api/registros", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 2;

    // Validar parâmetros
    if (
      !Number.isInteger(page) ||
      !Number.isInteger(limit) ||
      page < 1 ||
      limit < 1 ||
      limit > 100
    ) {
      return res.status(400).json({
        message: "Página ou limite inválido"
      });
    }

    // Calcular deslocamento
    const offset = (page - 1) * limit;

    // Buscar registros da página
    const [rows] = await pool.query(
      `SELECT * FROM registros
       ORDER BY id DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    // Contar total de registros
    const [countResult] = await pool.query(
      "SELECT COUNT(*) AS total FROM registros"
    );

    const total = Number(countResult[0].total);
    const totalPages = Math.ceil(total / limit);

if (page > totalPages && total > 0) {
  return res.status(404).json({
    message: "Página não encontrada",
    totalPaginas: totalPages
  });
}

    res.status(200).json({
      registros: rows,
      paginacao: {
        paginaAtual: page,
        limite: limit,
        totalRegistros: total,
        totalPaginas: totalPages
      }
    });

  } catch (error) {
    console.error("Erro ao buscar registros:", error.message);

    res.status(500).json({
      message: "Erro ao buscar registros"
    });
  }
});

// =====================================
// BUSCAR REGISTRO POR ID
// =====================================

app.get(
  "/api/registros/:id",
  validarId,
  validar,
  async (req, res) => {
    try {
      const { id } = req.params;

      const [rows] = await pool.query(
        "SELECT * FROM registros WHERE id = ?",
        [id]
      );

      if (rows.length === 0) {
        return res.status(404).json({
          message: "Registro não encontrado"
        });
      }

      res.status(200).json(rows[0]);

    } catch (error) {
      console.error("Erro ao buscar registro:", error.message);

      res.status(500).json({
        message: "Erro ao buscar registro"
      });
    }
  }
);

// =====================================
// CADASTRAR NOVO REGISTRO
// =====================================

app.post(
  "/api/registros",
  validarRegistro,
  validar,
  async (req, res) => {
    try {
      const { 
        nome,
        email,
        telefone,
        descricao,
        idade,
        data_nascimento,
        categoria,
        aceita_termos
      } = req.body;

      const [result] = await pool.query(
        `INSERT INTO registros 
        (nome, email, telefone, descricao, idade, data_nascimento, categoria, aceita_termos)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          nome,
          email,
          telefone || null,
          descricao || null,
          idade ?? null,
          data_nascimento || null,
          categoria || null,
          aceita_termos
        ]
      );

      res.status(201).json({
        message: "Registro criado com sucesso",
        id: result.insertId
      });

    } catch (error) {
      console.error("Erro ao criar registro:", error.message);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Este email já está cadastrado"
        });
      }

      res.status(500).json({
        message: "Erro ao criar registro"
      });
    }
  }
);

// =====================================
// ATUALIZAR REGISTRO
// =====================================

app.put(
  "/api/registros/:id",
  validarId,
  validarRegistro,
  validar,
  async (req, res) => {
    try {
      const { id } = req.params;
      const {
          nome,
          email,
          telefone,
          descricao,
          idade,
          data_nascimento, 
          categoria,
          aceita_termos
        } = req.body;

      const [result] = await pool.query(
        `UPDATE registros
         SET nome = ?,
         email = ?,
         telefone = ?,
         descricao = ?,
         idade = ?,
         data_nascimento = ?,
         categoria = ?,
         aceita_termos = ?
         WHERE id = ?`,
        [
          nome,
          email,
          telefone || null,
          descricao || null,
          idade ?? null,
          data_nascimento || null,
          categoria || null,
          aceita_termos,
          id
        ]
      );

      if (result.affectedRows === 0) {
        const [registros] = await pool.query(
          "SELECT id FROM registros WHERE id = ?",
          [id]
        );  
        if (registros.length ===0){
          return res.status(404).json({
          message: "Registro não encontrado"
          });
  }
}     

      res.status(200).json({
        message: "Registro atualizado com sucesso"
      });

    } catch (error) {
      console.error("Erro ao atualizar registro:", error.message);

      if (error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Este email já está cadastrado"
        });
      }

      res.status(500).json({
        message: "Erro ao atualizar registro"
      });
    }
  }
);

// =====================================
// EXCLUIR REGISTRO
// =====================================

app.delete(
  "/api/registros/:id",
  validarId,
  validar,
  async (req, res) => {
    try {
      const { id } = req.params;

      const [result] = await pool.query(
        "DELETE FROM registros WHERE id = ?",
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Registro não encontrado"
        });
      }

      res.status(200).json({
        message: "Registro excluído com sucesso"
      });

    } catch (error) {
      console.error("Erro ao excluir registro:", error.message);

      res.status(500).json({
        message: "Erro ao excluir registro"
      });
    }
  }
);

// =====================================
// INICIAR SERVIDOR
// =====================================

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
