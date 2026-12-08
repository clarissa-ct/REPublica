function validarJson(req, res, next) {

    // Verifica o formato da requisição
    if (!req.is('application/json')) {
        return res.status(415).json({
            mensagem: 'Envie os dados no formato application/json.'
        });
    }

    // Verifica se o corpo é um objeto válido
    if (
        !req.body ||
        typeof req.body !== 'object' ||
        Array.isArray(req.body)
    ) {
        return res.status(400).json({
            mensagem: 'O corpo da requisição deve ser um objeto JSON.'
        });
    }

    // Verifica se foram enviados dados
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            mensagem: 'Nenhuma informação foi enviada.'
        });
    }

    next();
}

module.exports = validarJson;
