import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";
import { LuCirclePlus, LuCircleCheck } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
import Modal from "../../components/Modal";

import {
  createCategoria,
  updateCategoria,
  getCategorias,
} from "../../services/categoriaService";

export default function AdminCategoria() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [abrirModalCadastro, setAbrirModalCadastro] = useState(false);
  const [abrirModalEdicao, setAbrirModalEdicao] = useState(false);
  const [nomeCategoria, setNomeCategoria] = useState("");
  const [nomeCategoriaCadastro, setNomeCategoriaCadastro] = useState("");
  const [categoriaSelecionado, setCategoriaSelecionado] = useState(null);

  useEffect(() => {
    carregarCategorias();
  }, []);

  async function carregarCategorias() {
    try {
      setLoading(true);
      const data = await getCategorias();
      setCategorias(data);
    } catch (error) {
      console.error("Erro ao buscar categorias", error);
    } finally {
      setLoading(false);
    }
  }

  async function actionCreateCategoria(nomeCategoria) {
    try {
      setLoading(true);
      const responseCreateCategoria = await createCategoria(nomeCategoria);
      if (responseCreateCategoria == 201) {
        setNomeCategoriaCadastro("");
        setAbrirModalCadastro(false);
        await carregarCategorias();
        alert("Categoria criada com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao criar categoria");
    } finally {
      setLoading(false);
    }
  }

  async function actionUpdateCategoria(id, nomeCategoria) {
    try {
      setLoading(true);
      const responseUpdateCategoria = await updateCategoria(id, nomeCategoria);
      if (responseUpdateCategoria == 200) {
        setAbrirModalEdicao(false);
        setNomeCategoria("");
        await carregarCategorias();
        alert("Categoria atualizada com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao editar categoria");
    } finally {
      setLoading(false);
    }
  }

  function abrirModalEdicaoComDados(item) {
    setCategoriaSelecionado(item);
    setNomeCategoria(item.nome);
    setAbrirModalEdicao(true);
  }

  return (
    <>
      {loading && <Loading />}
      <section className="admin-container-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-container-section-conteudo">
          <header className="admin-container-section-conteudo__header">
            <h1>Perfil Administrador: Listagem de Categorias</h1>
          </header>

          <div className="admin-container-section-conteudo__content">
            <div className="admin-container-section-conteudo__content-titulo">
              <div className="admin-container-section-conteudo__content-titulo-opcoes">
                <span>Nome da Categoria</span>
                <span>Ações</span>
              </div>
              <div className="box-redirect">
                <Link
                  className="botao-novo"
                  onClick={() => setAbrirModalCadastro(true)}
                >
                  <span>Nova Categoria</span>
                  <LuCirclePlus />
                </Link>
              </div>
            </div>
            <ul className="admin-container-section-conteudo__content-listagem">
              {categorias.map((item) => (
                <li
                  className="admin-container-section-conteudo__content-listagem-item"
                  key={item.id}
                >
                  <div className="box-texto">
                    <h3>{item.nome}</h3>
                  </div>

                  {/* <div className={`box-status ${item.situacao.toLowerCase()}`}>
                    <span>{item.situacao}</span>
                  </div> */}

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
        <h1>Cadastro de Categoria</h1>
        <input
          type="text"
          placeholder="Nome da categoria"
          className="input-nome"
          value={nomeCategoriaCadastro}
          onChange={(e) => setNomeCategoriaCadastro(e.target.value)}
        />
        <button
          className="button-send"
          onClick={() => actionCreateCategoria(nomeCategoriaCadastro)}
        >
          <span>Criar categoria</span>
          <LuCirclePlus />
        </button>
      </Modal>

      <Modal abrir={abrirModalEdicao} fechar={() => setAbrirModalEdicao(false)}>
        <h1>Edição de Categoria</h1>

        <input
          type="text"
          placeholder="Nome da categoria"
          className="input-nome"
          value={nomeCategoria}
          onChange={(e) => setNomeCategoria(e.target.value)}
        />

        {/* <select
          className="select-situacao"
          value={situacao}
          onChange={(e) => setSituacao(e.target.value)}
        >
          <option value="Ativo">Ativo</option>
          <option value="Inativo">Inativo</option>
        </select> */}

        <button
          className="button-send"
          onClick={() =>
            actionUpdateCategoria(categoriaSelecionado.id, nomeCategoria)
          }
        >
          <span>Atualizar categoria</span>
          <LuCircleCheck />
        </button>
      </Modal>
    </>
  );
}
