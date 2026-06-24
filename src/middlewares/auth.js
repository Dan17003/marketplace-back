const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'mi_clave_secreta_super_segura';

exports.verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ success: false, message: 'Acceso denegado. Token no provisto.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Guarda los datos del usuario descifrado (id, rol)
        next();
    } catch (error) {
        res.status(403).json({ success: false, message: 'Token inválido o expirado.' });
    }
};

exports.requerirRol = (rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.user || !rolesPermitidos.includes(req.user.rol)) {
            return res.status(403).json({ success: false, message: 'No tienes permisos para realizar esta acción.' });
        }
        next();
    };
};