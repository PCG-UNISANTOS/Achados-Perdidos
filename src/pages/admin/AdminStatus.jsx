import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";
import { LuCirclePlus, LuCircleCheck } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";

import { useState } from "react";
import Loading from "../../components/Loading";
import Modal from "../../components/Modal";

import { Link } from "react-router-dom";

import { createStatus, updateStatus } from "../../services/statusService";

export default function AdminStatus() {
  const optionsStatus = [
    { value: "DISPONIVEL", label: "Disponível", situacao: "Ativo" },
    { value: "DEVOLUÇÃO", label: "Em devolução", situacao: "Ativo" },
    { value: "EM ANÁLISE", label: "Em análise", situacao: "Ativo" },
    { value: "REIVINDICADO", label: "Reivindicado", situacao: "Ativo" },
    { value: "INDISPONÍVEL", label: "Indisponível", situacao: "Ativo" },
  ];

  const [loading, setLoading] = useState(false);
  const [abrirModalCadastro, setAbrirModalCadastro] = useState(false);
  const [abrirModalEdicao, setAbrirModalEdicao] = useState(false);
  const [nomeStatus, setNomeStatus] = useState("");
  const [nomeStatusCadastro, setNomeStatusCadastro] = useState("");
  const [statusSelecionado, setStatusSelecionado] = useState(null);
  const [situacao, setSituacao] = useState("Ativo");

  async function actionCreateStatus(nomeStatus) {
    try {
      setLoading(true);
      const responseCreateStatus = await createStatus({ status: nomeStatus });
      if (responseCreateStatus == 200) {
        setLoading(false);
        setAbrirModalCadastro(false);
        alert("Status criado com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao criar status");
    } finally {
      setLoading(false);
    }
  }

  async function actionUpdateStatus(id, nomeStatus, situacao) {
    try {
      setLoading(true);
      const responseUpdateStatus = await updateStatus(id, nomeStatus, situacao);
      if (responseUpdateStatus == 200) {
        setLoading(false);
        setAbrirModalEdicao(false);
        alert("Status atualizado com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao editar status");
    } finally {
      setLoading(false);
    }
  }

  function abrirModalEdicaoComDados(item) {
    setStatusSelecionado(item);
    setNomeStatus(item.label);
    setSituacao(item.situacao);
    setAbrirModalEdicao(true);
  }

  return (
    <>
      {loading && <Loading />}
      <section className="admin-container-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-container-section-conteudo">
          <header className="admin-container-section-conteudo__header">
            <h1>Perfil Administrador: Listagem de Status</h1>
          </header>

          <div className="admin-container-section-conteudo__content">
            <div className="admin-container-section-conteudo__content-titulo">
              <div className="admin-container-section-conteudo__content-titulo-opcoes">
                <span>Nome do Status</span>
                <span>Situação</span>
                <span>Ações</span>
              </div>
              <div className="box-redirect">
                <Link
                  className="botao-novo"
                  onClick={() => setAbrirModalCadastro(true)}
                >
                  <span>Novo Status</span>
                  <LuCirclePlus />
                </Link>
              </div>
            </div>
            <ul className="admin-container-section-conteudo__content-listagem">
              {optionsStatus.map((item) => (
                <li className="admin-container-section-conteudo__content-listagem-item">
                  <div className="box-texto">
                    <h3>{item.label}</h3>
                  </div>

                  <div className={`box-status ${item.situacao.toLowerCase()}`}>
                    <span>{item.situacao}</span>
                  </div>

                  <div className="box-acoes">
                    <Link
                      onClick={() => abrirModalEdicaoComDados(item)}
                      className="botao-editar"
                    >
                      <FaRegEdit />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </section>

      <Modal
        abrir={abrirModalCadastro}
        fechar={() => setAbrirModalCadastro(false)}
      >
        <h1>Cadastro de Status</h1>
        <input
          type="text"
          placeholder="Nome do status"
          className="input-nome"
          value={nomeStatusCadastro}
          onChange={(e) => setNomeStatusCadastro(e.target.value)}
        />
        <button
          className="button-send"
          onClick={() => actionCreateStatus(nomeStatusCadastro)}
        >
          <span>Criar status</span>
          <LuCirclePlus />
        </button>
      </Modal>

      <Modal abrir={abrirModalEdicao} fechar={() => setAbrirModalEdicao(false)}>
        <h1>Edição de Status</h1>

        <input
          type="text"
          placeholder="Nome do status"
          className="input-nome"
          value={nomeStatus}
          onChange={(e) => setNomeStatus(e.target.value)}
        />

        <select
          className="select-situacao"
          value={situacao}
          onChange={(e) => setSituacao(e.target.value)}
        >
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
        </select>

        <button
          className="button-send"
          onClick={() =>
            actionUpdateStatus(statusSelecionado.id, nomeStatus, situacao)
          }
        >
          <span>Atualizar status</span>
          <LuCircleCheck />
        </button>
      </Modal>
    </>
  );
}
