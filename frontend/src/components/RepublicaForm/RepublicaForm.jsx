
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Save, LoaderCircle } from 'lucide-react'
import EnderecoCep from '../EnderecoCep/EnderecoCep'

import '../../styles/admin.css'

export default function RepublicaForm({
  dadosIniciais = {},
  onSalvar,
  enviando = false,
  erro = '',
  textoBotao = 'Salvar república'
}) {
  const [dados, setDados] = useState(() => ({
    nome: dadosIniciais.nome || '',
    bairro: dadosIniciais.bairro || '',
    endereco: dadosIniciais.endereco || '',
    descricao: dadosIniciais.descricao || '',
    caracteristicas: (
      dadosIniciais.caracteristicas || []
    ).join('\n'),
    regras: dadosIniciais.regras || ''
  }))

  const [erroValidacao, setErroValidacao] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setDados(anterior => ({
      ...anterior,
      [name]: value
    }))

    setErroValidacao('')
  }

  function handleEnderecoEncontrado(endereco) {
    setDados(anterior => ({
      ...anterior,
      bairro: endereco.bairro || anterior.bairro,
      endereco: endereco.logradouro || anterior.endereco
    }))

    setErroValidacao('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (enviando) return

    setErroValidacao('')

    const nome = dados.nome.trim()
    const bairro = dados.bairro.trim()
    const endereco = dados.endereco.trim()
    const descricao = dados.descricao.trim()
    const regras = dados.regras.trim()

    const caracteristicas = dados.caracteristicas
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean)

    if (!nome || !bairro || !descricao) {
      setErroValidacao(
        'Nome, bairro e descrição são obrigatórios.'
      )
      return
    }

    if (nome.length > 150) {
      setErroValidacao(
        'O nome deve possuir até 150 caracteres.'
      )
      return
    }

    if (bairro.length > 100) {
      setErroValidacao(
        'O bairro deve possuir até 100 caracteres.'
      )
      return
    }

    if (endereco.length > 255) {
      setErroValidacao(
        'O endereço deve possuir até 255 caracteres.'
      )
      return
    }

    if (
      caracteristicas.length > 20 ||
      caracteristicas.some(item => item.length > 100)
    ) {
      setErroValidacao(
        'Informe até 20 características, com no máximo 100 caracteres cada.'
      )
      return
    }

    onSalvar({
      nome,
      bairro,
      endereco: endereco || null,
      descricao,
      caracteristicas: [...new Set(caracteristicas)],
      regras: regras || null
    })
  }

  return (
    <form
      className="admin-form"
      onSubmit={handleSubmit}
      aria-busy={enviando}
      noValidate
    >
      <p className="admin-form-ajuda">
        Os campos marcados com * são obrigatórios.
      </p>

      {(erroValidacao || erro) && (
        <div className="admin-form-erro" role="alert">
          {erroValidacao || erro}
        </div>
      )}

      <EnderecoCep
        onEnderecoEncontrado={handleEnderecoEncontrado}
        disabled={enviando}
      />

      <div className="admin-form-grid">
        <div className="admin-form-group">
          <label htmlFor="nome">
            Nome da república{' '}
            <span className="admin-form-obrigatorio">
              *
            </span>
          </label>

          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Ex.: República Universitária"
            value={dados.nome}
            onChange={handleChange}
            maxLength={150}
            disabled={enviando}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="bairro">
            Bairro{' '}
            <span className="admin-form-obrigatorio">
              *
            </span>
          </label>

          <input
            id="bairro"
            name="bairro"
            type="text"
            placeholder="Ex.: Centro"
            value={dados.bairro}
            onChange={handleChange}
            maxLength={100}
            disabled={enviando}
            required
          />
        </div>
      </div>

      <div className="admin-form-group">
        <label htmlFor="endereco">Endereço</label>

        <input
          id="endereco"
          name="endereco"
          type="text"
          placeholder="Ex.: Rua Exemplo, 100"
          value={dados.endereco}
          onChange={handleChange}
          maxLength={255}
          disabled={enviando}
          aria-describedby="republica-endereco-ajuda"
        />
        <span id="republica-endereco-ajuda" className="admin-form-ajuda">
          O endereço é opcional e poderá ser exibido
          publicamente quando utilizado em anúncios de vagas.
          Informe apenas dados que esteja autorizado a divulgar.
        </span>
      </div>

      <div className="admin-form-group">
        <label htmlFor="descricao">
          Descrição{' '}
          <span className="admin-form-obrigatorio">
            *
          </span>
        </label>

        <textarea
          id="descricao"
          name="descricao"
          placeholder="Descreva a república e o ambiente de convivência."
          value={dados.descricao}
          onChange={handleChange}
          rows={5}
          disabled={enviando}
          required
        />
      </div>

      <div className="admin-form-group">
        <label htmlFor="caracteristicas">
          Características
        </label>

        <textarea
          id="caracteristicas"
          name="caracteristicas"
          placeholder={'Wi-Fi\nLavanderia\nCozinha compartilhada'}
          value={dados.caracteristicas}
          onChange={handleChange}
          rows={5}
          disabled={enviando}
          aria-describedby="caracteristicas-ajuda"
        />

        <span
          id="caracteristicas-ajuda"
          className="admin-form-ajuda"
        >
          Informe uma característica por linha.
          Máximo de 20 características, com até
          100 caracteres cada.
        </span>
      </div>

      <div className="admin-form-group">
        <label htmlFor="regras">
          Regras de convivência
        </label>

        <textarea
          id="regras"
          name="regras"
          placeholder="Informe as regras e orientações para os moradores."
          value={dados.regras}
          onChange={handleChange}
          rows={5}
          disabled={enviando}
        />
      </div>

      <div className="admin-form-acoes">
        <Link
          to="/painel/republicas"
          className="admin-button admin-button-outline"
        >
          Cancelar
        </Link>

        <button
          type="submit"
          className="admin-button admin-button-primary"
          disabled={enviando}
        >
          {enviando ? (
            <>
              <LoaderCircle
                size={18}
                className="admin-loading-icon"
                aria-hidden="true"
              />
              Salvando...
            </>
          ) : (
            <>
              <Save size={18} aria-hidden="true" />
              {textoBotao}
            </>
          )}
        </button>
      </div>
    </form>
  )
}
