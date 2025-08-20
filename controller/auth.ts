import jwt from 'jsonwebtoken';
import type { Request, Response } from 'express';


const Admin_Email = process.env.ADMIN_EMAIL;
const Admin_Password = process.env.ADMIN_PASSWORD;

export const Login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (email === Admin_Email && password === Admin_Password) {
        const token = jwt.sign({ id: 'admin' }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
        return res.status(200).json({ token });
    } else {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
}