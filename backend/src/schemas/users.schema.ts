import z from "zod";




export const createUsersSchema = z.object({
    name: z.string().min(1, "O nome é obrigatório!"),
    email: z.email().min(1, "O email é obrigatório"),
    passwordHash: z.string().min(1, "A senha é obrigatória"),
})

export type createUsersBody = z.infer<typeof createUsersSchema>;