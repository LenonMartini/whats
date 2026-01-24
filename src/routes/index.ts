import { Router, Request, Response } from 'express';
import useRouters from './user.routes';
import authRouters from './auth.routes';

const router = Router();




router.get('/ping', (req: Request, res: Response) => {
    res.json({ pong: true });
});
router.use('/auth', authRouters);
router.use('/users', useRouters);


export default router;