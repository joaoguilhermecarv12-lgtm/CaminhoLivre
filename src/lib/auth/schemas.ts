import { z } from "zod";

export const passwordRules = [
  { id: "len", label: "Pelo menos 8 caracteres", test: (v: string) => v.length >= 8 },
  { id: "letter", label: "Pelo menos uma letra", test: (v: string) => /[A-Za-zÀ-ÿ]/.test(v) },
  { id: "number", label: "Pelo menos um número", test: (v: string) => /\d/.test(v) },
];

const email = z
  .string()
  .trim()
  .min(1, "Informe seu e-mail.")
  .email("Digite um e-mail válido, como nome@exemplo.com.");

const newPassword = z
  .string()
  .min(1, "Crie uma senha.")
  .max(128, "A senha pode ter no máximo 128 caracteres.")
  .refine(
    (v) => passwordRules.every((r) => r.test(v)),
    "A senha ainda não atende aos requisitos mínimos."
  );

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Informe sua senha."),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Informe seu nome completo.")
      .max(120, "O nome pode ter no máximo 120 caracteres."),
    email,
    password: newPassword,
    confirm: z.string().min(1, "Repita a senha."),
    terms: z.boolean().refine((v) => v === true, {
      message: "Para criar a conta, aceite os Termos de Uso e a Política de Privacidade.",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.confirm && data.confirm !== data.password) {
      ctx.addIssue({ code: "custom", path: ["confirm"], message: "As senhas não são iguais." });
    }
  });

export const forgotSchema = z.object({ email });

export const resetSchema = z
  .object({
    password: newPassword,
    confirm: z.string().min(1, "Repita a nova senha."),
  })
  .superRefine((data, ctx) => {
    if (data.confirm && data.confirm !== data.password) {
      ctx.addIssue({ code: "custom", path: ["confirm"], message: "As senhas não são iguais." });
    }
  });

export function fieldErrorsFromZod<K extends string>(error: z.ZodError): Partial<Record<K, string>> {
  const out: Partial<Record<K, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as K | undefined;
    if (key !== undefined && !out[key]) out[key] = issue.message;
  }
  return out;
}
