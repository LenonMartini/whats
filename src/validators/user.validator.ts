import z from "zod";

export const createUserSchema = z.object({
    name: z.string().min(2, 'Nome é obrigatorio').max(255),
    email: z.email('Formato de email incorreto'),
    password: z.string().min(6, 'Senha deve ter no minimo 6 caracteres'),

})