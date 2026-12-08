function errorMiddleware(error, req, res, next) {

    // Verifica se a resposta já foi iniciada
    if (res.headersSent) {
        return next(error);
    }

    // JSON inválido
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensagem: 'O JSON enviado possui um formato inválido.'
        });
    }

    // Requisição muito grande
    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            mensagem: 'O tamanho da requisição excede o limite permitido.'
        });
    }

    // Formato ou codificação não suportados
    if (
        error.type === 'encoding.unsupported' ||
        error.type === 'charset.unsupported'
    ) {
        return res.status(415).json({
            mensagem: 'Formato ou codificação não suportados.'
        });
    }

    // Requisição interrompida
    if (error.type === 'request.aborted') {
        return res.status(400).json({
            mensagem: 'A requisição foi interrompida.'
        });
    }

    // Violação de restrição de unicidade
    if (error.code === '23505') {
        return res.status(409).json({
            mensagem: 'Já existe um registro com essas informações.'
        });
    }

    // Violação de chave estrangeira
    if (error.code === '23503') {
        return res.status(409).json({
            mensagem: 'A operação não pode ser realizada devido a registros relacionados.'
        });
    }

    // Erros inesperados
    console.error('Erro interno da API:', {
        metodo: req.method,
        codigo: error.code || error.name
    });

    return res.status(500).json({
        mensagem: 'Ocorreu um erro interno no servidor.'
    });
}

module.exports = errorMiddleware;
