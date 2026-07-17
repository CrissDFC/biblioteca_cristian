const authorize = (requiredAccess) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Usuario no autenticado"
            });
        }

        const required = requiredAccess
            ? (Array.isArray(requiredAccess) ? requiredAccess : [requiredAccess])
            : [];
        if (!required.length) {
            return next();
        }

        const permisos = req.user.permisos || [];
        const authorized = required.some(
            access => access === req.user.role || permisos.includes(access)
        );
        if (!authorized) {
            return res.status(403).json({
                message: "No tiene permisos para realizar esta acción"
            });
        }
        next();
    };
};

module.exports = authorize;
