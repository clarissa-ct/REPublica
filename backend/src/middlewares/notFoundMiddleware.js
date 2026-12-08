function notFoundMiddleware(req, res) {

    return res.status(404).json({
        mensagem: 'Rota não encontrada.'
    });
}

module.exports = notFoundMiddleware;
