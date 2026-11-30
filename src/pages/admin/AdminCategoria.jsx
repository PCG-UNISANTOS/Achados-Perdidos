import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";
import { LuCirclePlus } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function AdminCategoria() {
  return (
    <>
      {/* {loading && <Loading />} */}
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
                <span>Situação</span>
                <span>Ações</span>
              </div>
              <div className="box-redirect">
                <Link
                  className="botao-novo"
                  onClick={() => alert("Deseja realmente criar novo status?")}
                >
                  <span>Nova Categoria</span>
                  <LuCirclePlus />
                </Link>
              </div>
            </div>
            <ul className="admin-container-section-conteudo__content-listagem">
              <li className="admin-container-section-conteudo__content-listagem-item">
                <div className="box-texto">
                  <h3>Eletrônicos</h3>
                </div>

                <div className="box-status ativo">
                  <span>Ativo</span>
                </div>

                <div className="box-acoes">
                  <Link
                    onClick={() => alert("Deseja alterar este local?")}
                    className="botao-editar"
                  >
                    <FaRegEdit />
                  </Link>
                </div>
              </li>

              <li className="admin-container-section-conteudo__content-listagem-item">
                <div className="box-texto">
                  <h3>Documentos</h3>
                </div>

                <div className="box-status ativo">
                  <span>Ativo</span>
                </div>

                <div className="box-acoes">
                  <Link
                    onClick={() => alert("Deseja alterar este local?")}
                    className="botao-editar"
                  >
                    <FaRegEdit />
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </main>
      </section>
    </>
  );
}
