
import { useEffect, useState } from 'react'
import { vagaService } from './services/vagaService'

function App() {
  const [vagas, setVagas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarVagas() {
      try {
        const dados = await vagaService.listarPublicas()
        setVagas(dados.vagas)
      } catch (error) {
        setErro(error.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarVagas()
  }, [])

  return (
    <main style={{ padding: '32px' }}>
      <h1>República Conecta</h1>

      <p>Encontre sua próxima moradia estudantil.</p>

      <h2 style={{ marginTop: '24px' }}>
        Teste de integração
      </h2>

      {carregando ? (
        <p>Carregando vagas...</p>
      ) : erro ? (
        <p>Erro: {erro}</p>
      ) : (
        <>
          <p>Conexão com a API realizada com sucesso!</p>
          <p>Total de vagas encontradas: {vagas.length}</p>
        </>
      )}
    </main>
  )
}

export default App
