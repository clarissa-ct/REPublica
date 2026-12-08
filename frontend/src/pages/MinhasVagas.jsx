
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
    ArrowLeft,
    BedDouble,
    Plus,
    LoaderCircle,
    CircleAlert,
    RefreshCw,
    CheckCircle
} from 'lucide-react'

import { vagaService } from '../services/vagaService'
import { republicaService } from '../services/republicaService'

import VagaAdminCard from '../components/VagaAdminCard/VagaAdminCard'

import '../styles/admin.css'

export default function MinhasVagas() {
    const [vagas, setVagas] = useState([])
    const [republicas, setRepublicas] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')
    const [tentativa, setTentativa] = useState(0)
    const [vagaProcessando, setVagaProcessando] = useState(null)
    const [mensagemSucesso, setMensagemSucesso] = useState('')
    const [erroOperacao, setErroOperacao] = useState('')

    useEffect(() => {
        let ativo = true

        async function carregarDados() {
            try {
                const [dadosVagas, dadosRepublicas] =
                    await Promise.all([
                        vagaService.listar(),
                        republicaService.listar()
                    ])

                if (ativo) {
                    setVagas(dadosVagas.vagas)
                    setRepublicas(dadosRepublicas.republicas)
                }
            } catch (error) {
                if (ativo) {
                    setErro(
                        error.message ||
                        'Não foi possível carregar as vagas.'
                    )
                }
            } finally {
                if (ativo) {
                    setCarregando(false)
                }
            }
        }

        carregarDados()

        return () => {
            ativo = false
        }
    }, [tentativa])

    function handleTentarNovamente() {
        setCarregando(true)
        setErro('')
        setVagas([])
        setRepublicas([])
        setTentativa(anterior => anterior + 1)
    }

    function obterNomeRepublica(republicaId) {
        const republica = republicas.find(
            item => Number(item.id) === Number(republicaId)
        )

        return republica?.nome
    }


    async function handleAlterarSituacao(id, novaSituacao) {
        if (vagaProcessando !== null) return

        setVagaProcessando(id)
        setMensagemSucesso('')
        setErroOperacao('')

        try {
            const resposta = await vagaService.alterarSituacao(
                id,
                novaSituacao
            )

            setVagas(anteriores =>
                anteriores.map(vaga =>
                    vaga.id === id
                        ? {
                            ...vaga,
                            ...resposta.vaga
                        }
                        : vaga
                )
            )

            setMensagemSucesso(
                novaSituacao === 'disponivel'
                    ? 'Vaga disponibilizada com sucesso!'
                    : 'Vaga marcada como ocupada com sucesso!'
            )
        } catch (error) {
            setErroOperacao(
                error.message ||
                'Não foi possível alterar a disponibilidade da vaga.'
            )
        } finally {
            setVagaProcessando(null)
        }
    }


    async function handleExcluir(vaga) {
        if (vagaProcessando !== null) return

        const confirmado = window.confirm(
            'Tem certeza de que deseja excluir este anúncio? Esta ação não poderá ser desfeita.'
        )

        if (!confirmado) return

        setVagaProcessando(vaga.id)
        setMensagemSucesso('')
        setErroOperacao('')

        try {
            await vagaService.excluir(vaga.id)

            setVagas(anteriores =>
                anteriores.filter(item => item.id !== vaga.id)
            )

            setMensagemSucesso(
                'Vaga excluída com sucesso!'
            )
        } catch (error) {
            setErroOperacao(
                error.message ||
                'Não foi possível excluir a vaga.'
            )
        } finally {
            setVagaProcessando(null)
        }
    }



    return (
        <div className="container admin-page">
            <Link
                to="/painel"
                className="admin-voltar"
            >
                <ArrowLeft size={18} aria-hidden="true" />
                Voltar ao painel
            </Link>

            <header className="admin-header">
                <div>
                    <h1 className="admin-title">
                        Minhas vagas
                    </h1>

                    <p className="admin-description">
                        Cadastre, edite e gerencie seus
                        anúncios e disponibilidades.
                    </p>
                </div>

                <Link
                    to="/painel/vagas/nova"
                    className="admin-button admin-button-primary"
                >
                    <Plus size={18} aria-hidden="true" />
                    Nova vaga
                </Link>
            </header>


            {mensagemSucesso && (
                <div
                    className="admin-mensagem-sucesso"
                    role="status"
                >
                    <CheckCircle size={20} aria-hidden="true" />
                    <span>{mensagemSucesso}</span>
                </div>
            )}

            {erroOperacao && (
                <div
                    className="admin-mensagem-erro"
                    role="alert"
                >
                    <CircleAlert size={20} aria-hidden="true" />
                    <span>{erroOperacao}</span>
                </div>
            )}


            {carregando ? (
                <div className="admin-estado" role="status">
                    <LoaderCircle
                        size={40}
                        className="admin-loading-icon"
                        aria-hidden="true"
                    />

                    <p>Carregando seus anúncios...</p>
                </div>
            ) : erro ? (
                <div className="admin-estado admin-estado-erro">
                    <CircleAlert size={40} aria-hidden="true" />

                    <div role="alert">
                        <h2>Não foi possível carregar as vagas</h2>
                        <p>{erro}</p>
                    </div>

                    <button
                        type="button"
                        className="admin-button admin-button-primary"
                        onClick={handleTentarNovamente}
                    >
                        <RefreshCw size={16} aria-hidden="true" />
                        Tentar novamente
                    </button>
                </div>
            ) : vagas.length === 0 ? (
                <div className="admin-estado">
                    <BedDouble size={40} aria-hidden="true" />

                    <h2>Nenhum anúncio cadastrado</h2>

                    <p>
                        Cadastre sua primeira vaga para
                        divulgar sua moradia estudantil.
                    </p>

                    <Link
                        to="/painel/vagas/nova"
                        className="admin-button admin-button-primary"
                    >
                        <Plus size={18} aria-hidden="true" />
                        Cadastrar vaga
                    </Link>
                </div>
            ) : (
                <section aria-label="Anúncios cadastrados">
                    <p className="admin-contador">
                        {vagas.length === 1
                            ? '1 anúncio cadastrado'
                            : `${vagas.length} anúncios cadastrados`}
                    </p>



                    <div className="admin-lista">
                        {vagas.map(vaga => (
                            <VagaAdminCard
                                key={vaga.id}
                                vaga={vaga}
                                nomeRepublica={
                                    obterNomeRepublica(vaga.republica_id)
                                }
                                onAlterarSituacao={
                                    vagaProcessando === null
                                        ? handleAlterarSituacao
                                        : undefined
                                }
                                onExcluir={
                                    vagaProcessando === null
                                        ? handleExcluir
                                        : undefined
                                }
                                processando={vagaProcessando === vaga.id}
                            />
                        ))}
                    </div>


                </section>
            )}
        </div>
    )
}
