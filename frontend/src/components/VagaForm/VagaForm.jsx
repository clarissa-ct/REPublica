
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Save, LoaderCircle } from 'lucide-react'
import EnderecoCep from '../EnderecoCep/EnderecoCep'

import '../../styles/admin.css'

export default function VagaForm({
  republicas = [],
  dadosIniciais = {},
  onSalvar,
  enviando = false,
  erro = '',
  textoBotao = 'Salvar vaga'
}) {
  const [dados, setDados] = useState(() => ({
    republica_id: String(dadosIniciais.republica_id ?? ''),
    valor: String(dadosIniciais.valor ?? ''),
    quantidade: String(dadosIniciais.quantidade ?? '1'),
    bairro: dadosIniciais.bairro || '',
    endereco: dadosIniciais.endereco || '',
    descricao: dadosIniciais.descricao || '',
    caracteristicas: (
      dadosIniciais.caracteristicas || []
    ).join('\n'),
    regras: dadosIniciais.regras || '',
    contato: dadosIniciais.contato || ''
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

  function handleRepublicaChange(event) {
    const id = event.target.value

    const republica = republicas.find(
      item => String(item.id) === id
    )

    setDados(anterior => ({
      ...anterior,
      republica_id: id,
      bairro: republica?.bairro || '',
      endereco: republica?.endereco || ''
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

    const republicaId = Number(dados.republica_id)
    const valor = dados.valor.trim().replace(',', '.')
    const quantidade = Number(dados.quantidade)
    const bairro = dados.bairro.trim()
    const endereco = dados.endereco.trim()
    const descricao = dados.descricao.trim()
    const regras = dados.regras.trim()
    const contato = dados.contato.trim()

    const caracteristicas = dados.caracteristicas
      .split('\n')
      .map(item => item.trim())
      .filter(Boolean)

    if (
      !Number.isInteger(republicaId) ||
      republicaId <= 0 ||
      republicaId > 2147483647 ||
      !republicas.some(
        item => Number(item.id) === republicaId
      )
    ) {
      setErroValidacao('Selecione uma república válida.')
      return
    }

    if (
      !/^\d{1,8}(\.\d{1,2})?$/.test(valor) ||
      Number(valor) <= 0
    ) {
      setErroValidacao(
        'Informe um valor maior que zero, com até duas casas decimais.'
      )
      return
    }

    if (
      !/^\d+$/.test(dados.quantidade.trim()) ||
      !Number.isInteger(quantidade) ||
      quantidade <= 0 ||
      quantidade > 2147483647
    ) {
      setErroValidacao(
        'A quantidade deve ser um número inteiro maior que zero.'
      )
      return
    }

    if (!bairro || !descricao || !contato) {
      setErroValidacao(
        'Bairro, descrição e contato são obrigatórios.'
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

    const emailValido =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato)

    const numerosTelefone = contato.replace(/\D/g, '')

    const telefoneValido =
      /^\+?[\d\s()-]+$/.test(contato) &&
      numerosTelefone.length >= 10 &&
      numerosTelefone.length <= 15

    if (
      contato.length > 255 ||
      (!emailValido && !telefoneValido)
    ) {
      setErroValidacao(
        'Informe um telefone ou e-mail de contato válido.'
      )
      return
    }

    onSalvar({
      republica_id: republicaId,
      valor,
      quantidade,
      bairro,
      endereco: endereco || null,
      descricao,
      caracteristicas: [...new Set(caracteristicas)],
      regras: regras || null,
      contato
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

      <div className="admin-form-group">
        <label htmlFor="republica_id">
          República{' '}
          <span className="admin-form-obrigatorio">*</span>
        </label>

        <select
          id="republica_id"
          name="republica_id"
          value={dados.republica_id}
          onChange={handleRepublicaChange}
          disabled={enviando}
          required
        >
          <option value="">
            Selecione uma república
          </option>

          {republicas.map(republica => (
            <option
              key={republica.id}
              value={republica.id}
            >
              {republica.nome} — {republica.bairro}
            </option>
          ))}
        </select>

        <span className="admin-form-ajuda">
          Selecione a república à qual a vaga pertence.
        </span>
      </div>

      <div className="admin-form-grid">
        <div className="admin-form-group">
          <label htmlFor="valor">
            Valor (R$){' '}
            <span className="admin-form-obrigatorio">*</span>
          </label>

          <input
            id="valor"
            name="valor"
            type="text"
            inputMode="decimal"
            placeholder="Ex.: 500,00"
            value={dados.valor}
            onChange={handleChange}
            disabled={enviando}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="quantidade">
            Quantidade de vagas{' '}
            <span className="admin-form-obrigatorio">*</span>
          </label>

          <input
            id="quantidade"
            name="quantidade"
            type="number"
            min="1"
            max="2147483647"
            step="1"
            value={dados.quantidade}
            onChange={handleChange}
            disabled={enviando}
            required
          />
        </div>
      </div>

      <EnderecoCep
        key={dados.republica_id}
        onEnderecoEncontrado={handleEnderecoEncontrado}
        disabled={enviando}
      />

      <div className="admin-form-grid">
        <div className="admin-form-group">
          <label htmlFor="bairro">
            Bairro{' '}
            <span className="admin-form-obrigatorio">*</span>
          </label>

          <input
            id="bairro"
            name="bairro"
            type="text"
            value={dados.bairro}
            onChange={handleChange}
            maxLength={100}
            disabled={enviando}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="endereco">
            Endereço
          </label>

          <input
            id="endereco"
            name="endereco"
            type="text"
            value={dados.endereco}
            onChange={handleChange}
            maxLength={255}
            disabled={enviando}
            aria-describedby="vaga-endereco-ajuda"
          />
          <span id="vaga-endereco-ajuda" className="admin-form-ajuda">
            O endereço informado será exibido publicamente
            nos detalhes da vaga quando ela estiver disponível.
          </span>
        </div>
      </div>

      <div className="admin-form-group">
        <label htmlFor="descricao">
          Descrição da vaga{' '}
          <span className="admin-form-obrigatorio">*</span>
        </label>

        <textarea
          id="descricao"
          name="descricao"
          placeholder="Descreva a vaga e suas condições."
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
          placeholder={'Wi-Fi\nMobiliado\nLavanderia'}
          value={dados.caracteristicas}
          onChange={handleChange}
          rows={5}
          disabled={enviando}
          aria-describedby="vaga-caracteristicas-ajuda"
        />

        <span
          id="vaga-caracteristicas-ajuda"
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
          placeholder="Informe as regras relacionadas à vaga."
          value={dados.regras}
          onChange={handleChange}
          rows={5}
          disabled={enviando}
        />
      </div>

      <div className="admin-form-group">
        <label htmlFor="contato">
          Contato{' '}
          <span className="admin-form-obrigatorio">*</span>
        </label>

        <input
          id="contato"
          name="contato"
          type="text"
          placeholder="Telefone ou e-mail"
          value={dados.contato}
          onChange={handleChange}
          maxLength={255}
          disabled={enviando}
          aria-describedby="vaga-contato-ajuda"
          required
        />

        <span
          id="vaga-contato-ajuda"
          className="admin-form-ajuda"
        >
          Esse contato será exibido publicamente
          na página de detalhes da vaga. Informe apenas um telefone ou e-mail que esteja autorizado a divulgar.
        </span>
      </div>

      <div className="admin-form-acoes">
        <Link
          to="/painel/vagas"
          className="admin-button admin-button-outline"
        >
          Cancelar
        </Link>

        <button
          type="submit"
          className="admin-button admin-button-primary"
          disabled={enviando || republicas.length === 0}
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
