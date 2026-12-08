// Consulta de endereço pela API ViaCEP

async function consultarCep(cep) {

    // Validação do formato
    if (
        typeof cep !== 'string' ||
        !/^\d{5}-?\d{3}$/.test(cep)
    ) {
        return {
            status: 400,
            mensagem: 'Informe um CEP válido com 8 dígitos.'
        };
    }

    // Remove o hífen
    const cepNormalizado = cep.replace('-', '');

    try {

        const url =
            `https://viacep.com.br/ws/${cepNormalizado}/json/`;

        const resposta = await fetch(url, {
            signal: AbortSignal.timeout(5000)
        });

        if (!resposta.ok) {
            return {
                status: 503,
                mensagem: 'Serviço de consulta de CEP indisponível.'
            };
        }

        const dados = await resposta.json();

        // Verifica se o CEP existe
        if (dados.erro === true || dados.erro === 'true') {
            return {
                status: 404,
                mensagem: 'CEP não encontrado.'
            };
        }

        return {
            status: 200,
            endereco: {
                cep: dados.cep,
                logradouro: dados.logradouro || '',
                bairro: dados.bairro || '',
                cidade: dados.localidade || '',
                uf: dados.uf || ''
            }
        };

    } catch (error) {

        console.error(
            'Erro ao consultar CEP:',
            error.name
        );

        return {
            status: 503,
            mensagem: 'Não foi possível consultar o CEP. Preencha o endereço manualmente.'
        };
    }
}

module.exports = {
    consultarCep
};
