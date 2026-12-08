import { useState } from 'react'
import { Search, LoaderCircle } from 'lucide-react'

import { enderecoService } from '../../services/enderecoService'

export default function EnderecoCep({
  onEnderecoEncontrado,
  disabled = false
}) {

  const [cep, setCep] = useState('')
  const [buscando, setBuscando] = useState(false)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  function handleChange(event) {

    const numeros = event.target.value
      .replace(/\D/g, '')
      .slice(0, 8)

    const formatado = numeros.replace(
      /^(\d{5})(\d)/,
      '$1-$2'
    )

    setCep(formatado)
    setErro('')
    setMensagem('')
  }

  async function buscarCep() {

    if (buscando || disabled) return

    setErro('')
    setMensagem('')

    const cepNormalizado = cep.replace(/\D/g, '')

    if (cepNormalizado.length !== 8) {
      setErro('Informe um CEP com 8 dígitos.')
      return
    }

    setBuscando(true)

    try {

      const resposta =
        await enderecoService.consultarCep(
          cepNormalizado
        )

      const endereco = resposta.endereco

      onEnderecoEncontrado(endereco)

      const localidade = [
        endereco.cidade,
        endereco.uf
      ].filter(Boolean).join(' - ')

      setMensagem(
        `CEP encontrado: ${localidade}. Confira os dados e complete o endereço.`
      )

    } catch (error) {

      setErro(
        error.message ||
        'Não foi possível consultar o CEP.'
      )

    } finally {
      setBuscando(false)
    }
  }

  return (

    <div className="admin-form-group cep-group">

      <label htmlFor="cep">
        CEP (opcional)
      </label>

      <div className="cep-input-wrapper">

        <input
          id="cep"
          name="cep"
          type="text"
          inputMode="numeric"
          placeholder="00000-000"
          autoComplete="postal-code"
          maxLength={9}
          value={cep}
          onChange={handleChange}
          disabled={disabled || buscando}
          aria-describedby="cep-ajuda"
        />

        <button
          type="button"
          className="admin-button admin-button-primary"
          onClick={buscarCep}
          disabled={disabled || buscando || !cep}
        >
          {buscando ? (
            <>
              <LoaderCircle
                size={18}
                className="admin-loading-icon"
                aria-hidden="true"
              />
              Buscando...
            </>
          ) : (
            <>
              <Search size={18} aria-hidden="true" />
              Buscar CEP
            </>
          )}
        </button>

      </div>

      <span
        id="cep-ajuda"
        className="admin-form-ajuda"
      >
        Consulte o CEP para preencher o bairro
        e o endereço automaticamente.
      </span>

      {erro && (
        <p className="cep-erro" role="alert">
          {erro}
        </p>
      )}

      {mensagem && (
        <p className="cep-sucesso" role="status">
          {mensagem}
        </p>
      )}

    </div>
  )
}
