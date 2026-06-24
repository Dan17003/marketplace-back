const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_secreta_super_segura';

exports.register = async (req, res) => {
    try {
        const { nombre, email, password, rol } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            nombre,
            email,
            password: hashedPassword,
            rol: rol || 'CUSTOMER' // Por defecto CUSTOMER si no se envía
        });

        res.status(201).json({ success: true, message: 'Usuario registrado con éxito' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error al registrar usuario', error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email } });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
        }

        const token = jwt.sign({ id: user.id, rol: user.rol, nombre: user.nombre }, JWT_SECRET, { expiresIn: '8h' });

        res.json({
            success: true,
            message: 'Login correcto',
            data: { token, user: { nombre: user.nombre, email: user.email, rol: user.rol } }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error en el servidor' });
    }
};