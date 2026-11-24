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

  body("descricao")
    .optional()
    .isString()
    .withMessage("Descrição deve ser um texto")
];

export const validarId = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("ID deve ser um número inteiro positivo")
];