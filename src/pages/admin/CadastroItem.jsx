import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";

import Loading from "../../components/Loading";

import { useState, useEffect } from "react";

import { createItem } from "../../services/itemService";
import { getLocais } from "../../services/localService";
import { getCategorias } from "../../services/categoriaService";
import { getStatus } from "../../services/statusService";

export default function CadastroItem() {
  const [loading, setLoading] = useState(false);
  const [locais, setLocais] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [status, setStatus] = useState([]);
  const [formulario, setFormulario] = useState({
    nome: "",
    dataEncontrado: "",
    localId: "",
    categoriaId: "",
    statusId: "",
    informacoes: "",
    descricao: "",
    imagens: [],
  });

  useEffect(() => {
    carregarValores();
  }, []);

  async function carregarValores() {
    try {
      setLoading(true);
      const dataLocais = await getLocais();
      setLocais(dataLocais);
      const dataCategorias = await getCategorias();
      setCategorias(dataCategorias);
      const dataStatus = await getStatus();
      setStatus(dataStatus);
    } catch (error) {
      console.error("Erro ao buscar valores", error);
    } finally {
      setLoading(false);
    }
  }

  async function actionCreateItem(event) {
    event.preventDefault();
    try {
      setLoading(true);
      const response = await createItem(formulario);
      if (response == 201) {
        alert("Item cadastrado com sucesso!");
      }
    } catch (error) {
      console.error("Erro ao cadastrar item:", error);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(event) {
    const { name, value, files } = event.target;

    setFormulario({
      ...formulario,
      [name]: files ? Array.from(files) : value,
    });
  }

  return (
    <>
      {loading && <Loading />}
      <section className="admin-container-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-container-section-conteudo">
          <header className="admin-container-section-conteudo__header">
            <h1>Perfil Administrador: Cadastro de Item</h1>
          </header>

          <form className="formulario-cadastro" onSubmit={actionCreateItem}>
            <div className="box-principal">
              <div className="linha-um">
                <input
                  type="text"
                  name="nome"
                  value={formulario.nome}
                  onChange={handleChange}
                  placeholder="Nome do Item"
                  className="nome-input"
                />

                <input
                  type="date"
                  name="dataEncontrado"
                  value={formulario.dataEncontrado}
                  onChange={handleChange}
                  className="data-input"
                />
              </div>

              <div className="linha-dois">
                <select
                  name="localId"
                  value={formulario.localId}
                  onChange={handleChange}
                  className="local-select"
                >
                  <option value="">
                    Selecione o local que o item foi encontrado
                  </option>
                  {locais.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.nome}
                    </option>
                  ))}
                </select>

                <select
                  name="categoriaId"
                  value={formulario.categoriaId}
                  onChange={handleChange}
                  className="categoria-select"
                >
                  <option value="">Selecione a categoria do item</option>
                  {categorias.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.nome}
                    </option>
                  ))}
                </select>

                <select
                  name="statusId"
                  value={formulario.statusId}
                  onChange={handleChange}
                  className="status-select"
                >
                  <option value="">Selecione o status do item</option>
                  {status.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.statusSet}
                    </option>
                  ))}
                </select>
              </div>

              <div className="linha-tres">
                <textarea
                  name="informacoes"
                  value={formulario.informacoes}
                  onChange={handleChange}
                  className="informacoes-input"
                  placeholder="Informações adicionais"
                />
              </div>

              <div className="linha-quatro">
                <input
                  type="file"
                  name="imagens"
                  accept=".png, .jpg, .jpeg"
                  multiple
                  onChange={handleChange}
                  className="upload-input"
                />
              </div>
            </div>

            <div className="box-lateral">
              <textarea
                name="descricao"
                value={formulario.descricao}
                onChange={handleChange}
                className="descricao-input"
                placeholder="Descreva com detalhes do item"
              />

              <button type="submit" className="button-send">
                Cadastrar Item
              </button>
            </div>
          </form>
        </main>
      </section>
    </>
  );
}
