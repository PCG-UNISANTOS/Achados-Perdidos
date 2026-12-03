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
import imgTeste from "../../Arquitetura/Imagens/item1.jpeg";
import { itensMock } from "../../Arquitetura/JavaScript/mock";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
//API
import { getItens, deleteItem } from "../../services/itemService";

export default function AdminListagem() {
  const [itens, setItens] = useState([]);
  const [itensFiltrados, setItensFiltrados] = useState([]);

  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("");
  const [status, setStatus] = useState("");

  const [loading, setLoading] = useState(false);
  const [abrirModalCadastro, setAbrirModalCadastro] = useState(false);
  const [abrirModalEdicao, setAbrirModalEdicao] = useState(false);
  const [abrirModalExclusao, setAbrirModalExclusao] = useState(false);

  const [itemSelecionadoCadastro, setItemSelecionadoCadastro] = useState(null);
  const [itemSelecionado, setItemSelecionado] = useState(null);

  useEffect(() => {
    carregarItens();
  }, []);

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
    setItemSelecionado(item);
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
                <li className="list-item">
                  <div className="box-item">
                    <div className="box-item-img">
                      <img src={item.imagem} alt={item.nome} />
                    </div>
                    <h3>{item.nome}</h3>
                  </div>

                  <div className="box-categoria">
                    <span>{item.categoriaNome}</span>
                  </div>

                  <div className="box-local">
                    <span>{item.local}</span>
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
      </Modal>

      <Modal
        abrir={abrirModalExclusao}
        fechar={() => setAbrirModalExclusao(false)}
      >
        <h1>Excluir item</h1>

        <div className="box-item">
          <div className="box-item-img">
            <img
              src={itemSelecionado?.imagem}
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
                Local : <span>{itemSelecionado?.local}</span>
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
