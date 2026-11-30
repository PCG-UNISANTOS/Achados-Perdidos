import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";
import { LuCirclePlus } from "react-icons/lu";
import { FaRegEdit } from "react-icons/fa";

import { Link } from "react-router-dom";

export default function AdminStatus() {
  return (
    <>
      {/* {loading && <Loading />} */}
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
                  onClick={() => alert("Deseja realmente criar novo status?")}
                >
                  <span>Novo Status</span>
                  <LuCirclePlus />
                </Link>
              </div>
            </div>
            <ul className="admin-container-section-conteudo__content-listagem">
              <li className="admin-container-section-conteudo__content-listagem-item">
                <div className="box-texto">
                  <h3>Em separação</h3>
                </div>

                <div className="box-status inativo">
                  <span>Inativo</span>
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
                  <h3>Disponível</h3>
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
