import { body, param } from "express-validator";

export const validarRegistro = [
  body("nome")
    .trim()
    .notEmpty()
    .withMessage("Nome é obrigatório")
    .isLength({ max: 150 })
    .withMessage("Nome deve ter no máximo 150 caracteres"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email é obrigatório")
    .isEmail()
    .withMessage("Email inválido")
    .isLength({ max: 150 })
    .withMessage("Email deve ter no máximo 150 caracteres"),

  body("telefone")
    .optional({ values: "falsy" })
    .isLength({ max: 20 })
    .withMessage("Telefone deve ter no máximo 20 caracteres"),

  body("idade")
    .optional({values:"null"})
    .custom((valor) => {
      const idade = Number(valor);

      return Number.isInteger(idade) &&
        idade >=1 &&
        idade <= 120;
    })
    .withMessage("Idade deve ser um número inteiro entre 1 e 120"),
  
  body("data_nascimento")
    .optional({values:"null"})
    .isISO8601({strict: true})
    .withMessage("Data de nascimento inválida"),

  body("categoria")
    .optional({values: "falsy"})
    .isString()
    .isLength({max:50})
    .withMessage("Categoria deve ter no máximo 50 caracteres"),

  body("aceita_termos")
    .isBoolean()
    .withMessage("Aceite dos termos deve ser verdadeiro ou falso")
    .custom((valor) =>{
      return valor === true || valor === 1 || 
        valor === "true" || valor === "1";
    })
    .withMessage("É necessário aceitar todos os termos")
  ];



export const validarId = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("ID deve ser um número inteiro positivo")
];