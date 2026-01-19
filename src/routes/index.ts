import { Router, Request, Response } from 'express';
import useRouters from './user.router';

const router = Router();




router.get('/ping', (req: Request, res: Response) => {
    res.json({ pong: true });
});

router.use('/users', useRouters);

export default router;