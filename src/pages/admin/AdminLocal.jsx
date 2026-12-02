import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";
import { LuCirclePlus, LuCircleCheck } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";
import { useState } from "react";
import Loading from "../../components/Loading";
import Modal from "../../components/Modal";
import { Link } from "react-router-dom";
import { createLocal } from "../../services/localService";

export default function AdminLocal() {
  const locais = [
    { id: 1, local: "Sala 201", situacao: "Ativo" },
    { id: 2, local: "Laboratório 5", situacao: "Inativo" },
    { id: 3, local: "Refeitório", situacao: "Ativo" },
  ];

  const [loading, setLoading] = useState(false);
  const [nomeLocal, setNomeLocal] = useState("");
  const [nomeLocalCadastro, setNomeLocalCadastro] = useState("");
  const [localSelecionado, setLocalSelecionado] = useState(null);
  const [situacao, setSituacao] = useState("Ativo");

  const [abrirModalCadastro, setAbrirModalCadastro] = useState(false);
  const [abrirModalEdicao, setAbrirModalEdicao] = useState(false);

  async function actionCreateLocal(nomeLocal) {
    try {
      setLoading(true);
      const responseCreateLocal = await createLocal({ local: nomeLocal });
      if (responseCreateLocal == 200) {
        setLoading(false);
        setAbrirModalCadastro(false);
        alert("Local criado com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao criar local");
    } finally {
      setLoading(false);
    }
  }

  async function actionUpdateLocal(id, nomeLocal, situacao) {
    try {
      setLoading(true);
      const responseUpdateLocal = await updateLocal(id, nomeLocal, situacao);
      if (responseUpdateLocal == 200) {
        setLoading(false);
        setAbrirModalEdicao(false);
        alert("Local atualizado com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao editar local");
    } finally {
      setLoading(false);
    }
  }

  function abrirModalEdicaoComDados(item) {
    setLocalSelecionado(item);
    setNomeLocal(item.local);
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
            <h1>Perfil Administrador: Listagem de Local</h1>
          </header>

          <div className="local-content">
            <div className="local-content-titulo">
              <div className="local-content-titulo-opcoes">
                <span>Nome do Local</span>
                <span>Situação</span>
                <span>Ações</span>
              </div>
              <div className="box-redirect">
                <Link
                  className="botao-novo"
                  onClick={() => setAbrirModalCadastro(true)}
                >
                  <span>Novo Local</span>
                  <LuCirclePlus />
                </Link>
              </div>
            </div>
            <ul className="local-content-listagem">
              {locais.map((item) => (
                <li key={item.id} className="local-content-listagem-item">
                  <div className="box-texto">
                    <h3>{item.local}</h3>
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
        <h1>Cadastro de Local</h1>
        <input
          type="text"
          placeholder="Nome do Local"
          className="input-nome"
          value={nomeLocalCadastro}
          onChange={(e) => setNomeLocalCadastro(e.target.value)}
        />
        <button
          className="button-send"
          onClick={() => actionCreateLocal(nomeLocalCadastro)}
        >
          <span>Criar local</span>
          <LuCirclePlus />
        </button>
      </Modal>

      <Modal abrir={abrirModalEdicao} fechar={() => setAbrirModalEdicao(false)}>
        <h1>Edição de Local</h1>

        <input
          type="text"
          placeholder="Nome do Local"
          className="input-nome"
          value={nomeLocal}
          onChange={(e) => setNomeLocal(e.target.value)}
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
            actionUpdateLocal(localSelecionado.id, nomeLocal, situacao)
          }
        >
          <span>Atualizar local</span>
          <LuCircleCheck />
        </button>
      </Modal>
    </>
  );
}
