const jwt = require('jsonwebtoken');

function autenticar(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            mensagem: 'Acesso não autorizado. Realize o login.'
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256']
            }
        );

        if (!Number.isInteger(decoded.id)) {
            return res.status(401).json({
                mensagem: 'Token inválido.'
            });
        }

        req.responsavel = {
            id: decoded.id
        };

        next();

    } catch (error) {
        return res.status(401).json({
            mensagem: 'Sessão inválida ou expirada.'
        });
    }
}

module.exports = autenticar;
