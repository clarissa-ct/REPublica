
import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'

const filtrosIniciais = {
  pesquisa: '',
  bairro: '',
  valor_min: '',
  valor_max: '',
  caracteristicas: '',
  ordenacao: 'mais_recente',
}

export default function VagaFiltros({ onBuscar }) {
  const [filtros, setFiltros] = useState(filtrosIniciais)
  const [erro, setErro] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFiltros((anterior) => ({
      ...anterior,
      [name]: value,
    }))

    setErro('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    setErro('')

    const valorMin = filtros.valor_min.trim().replace(',', '.')
    const valorMax = filtros.valor_max.trim().replace(',', '.')

    const valorValido = /^\d{1,8}(\.\d{1,2})?$/

    if (valorMin && !valorValido.test(valorMin)) {
      setErro('Informe um valor mínimo válido.')
      return
    }

    if (valorMax && !valorValido.test(valorMax)) {
      setErro('Informe um valor máximo válido.')
      return
    }

    if (
      valorMin !== '' &&
      valorMax !== '' &&
      Number(valorMin) > Number(valorMax)
    ) {
      setErro(
        'O valor mínimo não pode ser maior que o valor máximo.'
      )
      return
    }

    const caracteristicas = filtros.caracteristicas
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    if (
      caracteristicas.length > 20 ||
      caracteristicas.some((item) => item.length > 100)
    ) {
      setErro('Informe até 20 características válidas.')
      return
    }

    onBuscar({
      pesquisa: filtros.pesquisa.trim(),
      bairro: filtros.bairro.trim(),
      valor_min: valorMin,
      valor_max: valorMax,
      caracteristicas: [...new Set(caracteristicas)],
      ordenacao: filtros.ordenacao,
    })
  }

  function limparFiltros() {
    setFiltros(filtrosIniciais)
    setErro('')

    onBuscar({
      ordenacao: 'mais_recente',
    })
  }

  return (
    <section id="buscar-vagas" className="container home-search">
      <div className="search-card">
        <h2 className="search-title">
          <SlidersHorizontal size={24} aria-hidden="true" />
          Encontre sua vaga
        </h2>

        <form
          className="search-form"
          onSubmit={handleSubmit}
        >
          {erro && (
            <p className="search-error" role="alert">
              {erro}
            </p>
          )}

          <div className="search-grid">
            <div className="search-field">
              <label htmlFor="pesquisa">Pesquisar</label>

              <input
                id="pesquisa"
                name="pesquisa"
                placeholder="Nome da república ou localização"
                value={filtros.pesquisa}
                onChange={handleChange}
                maxLength={150}
              />
            </div>

            <div className="search-field">
              <label htmlFor="bairro">Bairro</label>

              <input
                id="bairro"
                name="bairro"
                placeholder="Informe o bairro"
                value={filtros.bairro}
                onChange={handleChange}
                maxLength={100}
              />
            </div>

            <div className="search-field">
              <label htmlFor="valor_min">
                Valor mínimo (R$)
              </label>

              <input
                id="valor_min"
                name="valor_min"
                inputMode="decimal"
                placeholder="0,00"
                value={filtros.valor_min}
                onChange={handleChange}
              />
            </div>

            <div className="search-field">
              <label htmlFor="valor_max">
                Valor máximo (R$)
              </label>

              <input
                id="valor_max"
                name="valor_max"
                inputMode="decimal"
                placeholder="1000,00"
                value={filtros.valor_max}
                onChange={handleChange}
              />
            </div>

            <div className="search-field">
              <label htmlFor="caracteristicas">
                Características
              </label>

              <input
                id="caracteristicas"
                name="caracteristicas"
                placeholder="Wi-Fi, mobiliado, garagem"
                value={filtros.caracteristicas}
                onChange={handleChange}
                aria-describedby="caracteristicas-ajuda"
              />

              <small id="caracteristicas-ajuda">
                Separe as características por vírgula.
              </small>
            </div>

            <div className="search-field">
              <label htmlFor="ordenacao">Ordenar por</label>

              <select
                id="ordenacao"
                name="ordenacao"
                value={filtros.ordenacao}
                onChange={handleChange}
              >
                <option value="mais_recente">
                  Mais recentes
                </option>

                <option value="menor_valor">
                  Menor valor
                </option>
              </select>
            </div>
          </div>

          <div className="search-actions">
            <button
              type="button"
              className="clear-button"
              onClick={limparFiltros}
            >
              <X size={18} aria-hidden="true" />
              Limpar filtros
            </button>

            <button
              type="submit"
              className="search-button"
            >
              <Search size={18} aria-hidden="true" />
              Buscar vagas
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

