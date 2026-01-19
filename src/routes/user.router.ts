import { Router } from "express";
import * as userController from '../controllers/user.controller';
const router = Router();

// GET /api/users - Get all users
router.get('/', userController.getUsers);
// GET /api/users/:id - Get user by id
router.get('/:id', userController.getUserById);
// POST /api/users - Create new user
router.post('/', userController.createUser);

export default router;