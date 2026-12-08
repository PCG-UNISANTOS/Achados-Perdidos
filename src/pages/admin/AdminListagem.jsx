//componentes
import Loading from "../../components/Loading";
import SideBar from "../../components/SideBar";
import Filter from "../../components/Filter";
import Modal from "../../components/Modal";
//REACT
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
//IMPORTACOES
import { adminMenu } from "../../config/menu";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { LuCircleCheck } from "react-icons/lu";
//API
import { getItens, deleteItem, updateItem } from "../../services/itemService";
import { getLocais } from "../../services/localService";
import { getStatus } from "../../services/statusService";

export default function AdminListagem() {
  const [itens, setItens] = useState([]);
  const [itensFiltrados, setItensFiltrados] = useState([]);

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(false);
  const [abrirModalEdicao, setAbrirModalEdicao] = useState(false);
  const [abrirModalExclusao, setAbrirModalExclusao] = useState(false);

  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [itemSelecionadoEdicao, setItemSelecionadoEdicao] = useState(null);

  const [locais, setLocais] = useState([]);
  const [statusForm, setStatusForm] = useState([]);
  const [localSelecionado, setLocalSelecionado] = useState("");
  const [statusSelecionado, setStatusSelecionado] = useState("");

  useEffect(() => {
    carregarItens();
    carregarValores();
  }, []);

  async function carregarValores() {
    try {
      setLoading(true);
      const dataLocais = await getLocais();
      setLocais(dataLocais);
      const dataStatus = await getStatus();
      setStatusForm(dataStatus);
    } catch (error) {
      console.error("Erro ao buscar valores", error);
    } finally {
      setLoading(false);
    }
  }

  async function carregarItens() {
    try {
      setLoading(true);
      const data = await getItens();
      setItens(data);
      setItensFiltrados(data);
    } catch (error) {
      console.error("Erro ao buscar itens:", error);
    } finally {
      setLoading(false);
    }
  }

  async function actionDeleteItem(id) {
    try {
      setLoading(true);
      const responseDeleteItem = await deleteItem(id);
      if (responseDeleteItem == 200) {
        setLoading(false);
        setAbrirModalExclusao(false);
        alert("Item excluído com sucesso");
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir item");
    } finally {
      setLoading(false);
    }
  }

  async function actionUpdateItem() {
    try {
      setLoading(true);

      const itemAtualizado = {
        ...itemSelecionadoEdicao,
        localId: Number(localSelecionado),
        statusId: Number(statusSelecionado),
      };

      const responseUpdateItem = await updateItem(
        itemAtualizado.id,
        itemAtualizado,
      );

      if (responseUpdateItem === 200) {
        setAbrirModalEdicao(false);
        alert("Item atualizado com sucesso!");
        carregarItens();
      }
    } catch (error) {
      console.error(error);
      alert("Erro ao atualizar item");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let resultado = [...itens];

    // Busca por nome
    if (busca) {
      resultado = resultado.filter((item) =>
        item.nome.toLowerCase().includes(busca.toLowerCase()),
      );
    }

    // Categoria
    if (categoria?.value) {
      resultado = resultado.filter(
        (item) => item.categoriaNome === categoria.value,
      );
    }

    // Status
    if (status?.value) {
      resultado = resultado.filter((item) => item.statusNome === status.value);
    }

    setItensFiltrados(resultado);
  }, [itens, busca, categoria, status]);

  function abrirModalEdicaoComDados(item) {
    setItemSelecionadoEdicao(item);
    setLocalSelecionado(String(item.localId));
    setStatusSelecionado(String(item.statusId));
    setAbrirModalEdicao(true);
  }

  function abrirModalExclusaoComDados(item) {
    setItemSelecionado(item);
    setAbrirModalExclusao(true);
  }

  return (
    <>
      {loading && <Loading />}
      <section className="admin-listagem-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-listagem-conteudo">
          <header className="admin-listagem-conteudo__header">
            <h1>Perfil Administrador: Listagem de Itens Cadastrados</h1>
          </header>

          <Filter
            busca={busca}
            setBusca={setBusca}
            categoria={categoria}
            setCategoria={setCategoria}
            status={status}
            setStatus={setStatus}
          />

          <div className="admin-listagem-conteudo__content">
            <div className="box-opcoes">
              <span>Item</span>
              <span>Categoria</span>
              <span>Local</span>
              <span>Status</span>
              <span>Ações</span>
            </div>

            <ul className="list">
              {itensFiltrados.map((item) => (
                <li className="list-item" key={item.id}>
                  <div className="box-item">
                    <div className="box-item-img">
                      <img src={item.fotoCapaUrl} alt={item.nome} />
                    </div>
                    <h3>{item.nome}</h3>
                  </div>

                  <div className="box-categoria">
                    <span>{item.categoriaNome}</span>
                  </div>

                  <div className="box-local">
                    <span>{item.localNome}</span>
                  </div>

                  <div className="box-status">
                    <span>{item.statusNome}</span>
                  </div>

                  <div className="box-acoes">
                    <Link
                      onClick={() => abrirModalEdicaoComDados(item)}
                      className="botao-editar"
                    >
                      <FaRegEdit />
                    </Link>
                    <Link
                      onClick={() => abrirModalExclusaoComDados(item)}
                      className="botao-excluir"
                    >
                      <FaRegTrashCan />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </section>
      <Modal abrir={abrirModalEdicao} fechar={() => setAbrirModalEdicao(false)}>
        <h1>Editar item</h1>
        <input
          type="text"
          placeholder="Nome do Item"
          className="input-nome"
          value={itemSelecionadoEdicao?.nome || ""}
          onChange={(e) =>
            setItemSelecionadoEdicao({
              ...itemSelecionadoEdicao,
              nome: e.target.value,
            })
          }
        />

        <input
          type="text"
          placeholder="Descrição do Item"
          className="input-nome"
          value={itemSelecionadoEdicao?.descricao || ""}
          onChange={(e) =>
            setItemSelecionadoEdicao({
              ...itemSelecionadoEdicao,
              descricao: e.target.value,
            })
          }
        />

        <select
          className="select-situacao"
          value={localSelecionado}
          onChange={(e) => setLocalSelecionado(e.target.value)}
        >
          {locais.map((option) => (
            <option key={option.id} value={option.id}>
              {option.nome}
            </option>
          ))}
        </select>

        <select
          className="select-situacao"
          value={statusSelecionado}
          onChange={(e) => setStatusSelecionado(e.target.value)}
        >
          {statusForm.map((option) => (
            <option key={option.id} value={option.id}>
              {option.statusSet}
            </option>
          ))}
        </select>
        <button className="button-send" onClick={actionUpdateItem}>
          <span>Atualizar item</span>
          <LuCircleCheck />
        </button>
      </Modal>

      <Modal
        abrir={abrirModalExclusao}
        fechar={() => setAbrirModalExclusao(false)}
      >
        <h1>Excluir item</h1>

        <div className="box-item">
          <div className="box-item-img">
            <img
              src={itemSelecionado?.fotoCapaUrl}
              alt={itemSelecionado?.nome}
            ></img>
          </div>
          <div className="box-item-texto">
            <p className="box-item-texto-titulo">
              Tem certeza que deseja <span>excluir</span> este item?
            </p>

            <div className="box-item-texto-descricao">
              <h4>
                Nome do item: <span>{itemSelecionado?.nome}</span>
              </h4>
              <h4>
                Categoria: <span>{itemSelecionado?.categoriaNome}</span>
              </h4>

              <h4>
                Local : <span>{itemSelecionado?.localNome}</span>
              </h4>
            </div>
          </div>
        </div>

        <button
          className="button-excluir"
          onClick={() => actionDeleteItem(itemSelecionado?.id)}
        >
          <span>Excluir item</span>
          <FaRegTrashCan />
        </button>
      </Modal>
    </>
  );
}
