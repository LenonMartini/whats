import { RequestHandler } from "express";
import { createUserSchema } from "../validators/user.validator";
import * as userService from '../services/user.service';


export const getUsers: RequestHandler = async (req, res) => {
    const users = await userService.getUsers();
    res.status(200).json({ error: null, data: users });
}

export const getUserById: RequestHandler = async (req, res) => {
    const id = req.params.id;
    const user = await userService.getUserById(id);
    res.status(200).json({ error: null, data: user });
}
export const createUser: RequestHandler = async (req, res) => {
    const data = createUserSchema.parse(req.body);
    const user = await userService.createUser(data);
    res.status(201).json({ error: null, data: user });
};