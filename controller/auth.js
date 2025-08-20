import jwt from 'jsonwebtoken';
const Admin_Email = process.env.ADMIN_EMAIL;
const Admin_Password = process.env.ADMIN_PASSWORD;
export const Login = (req, res) => {
    const { email, password } = req.body;
    if (email === Admin_Email && password === Admin_Password) {
        const token = jwt.sign({ id: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return res.status(200).json({ token });
    }
    else {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
};
//# sourceMappingURL=auth.js.map