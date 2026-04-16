import { RequestHandler } from "express"
import { authLoginSchema } from "../validators/auth.validator"
import * as authService from '../services/auth.service'
import { AppError } from "../utils/apperror";
export const login: RequestHandler = async (req, res) => {
    const data = authLoginSchema.parse(req.body);
    const response = await authService.login(data.email, data.password);
    if (!response) {
        throw new AppError('Credenciais invalidas', 401);
    }
    return res.json({ error: null, data: response });

}


export const me = async () => {

}

export const logout = async () => {

}