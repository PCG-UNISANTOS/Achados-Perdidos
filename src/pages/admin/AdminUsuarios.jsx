import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";

import Loading from "../../components/Loading";

import { getUsuarios } from "../../services/authService";

import { useState, useEffect } from "react";

export default function AdminUsuarios() {
  const [loading, setLoading] = useState(false);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    carregarLocais();
  }, []);

  async function carregarLocais() {
    try {
      setLoading(true);
      const data = await getUsuarios();
      setUsuarios(data);
    } catch (error) {
      console.error("Erro ao buscar usuarios", error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <>
      {loading && <Loading />}
      <section className="admin-container-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-container-section-conteudo">
          <header className="admin-container-section-conteudo__header">
            <h1>Perfil Administrador: Listagem de Usuários</h1>
          </header>

          <div className="admin-container-section-conteudo__content">
            <div className="admin-container-section-conteudo__content-titulo">
              <div className="admin-container-section-conteudo__content-titulo-opcoes">
                <span>Nome do Usuário</span>
                <span>Tipo</span>
              </div>
            </div>
            <ul className="admin-container-section-conteudo__content-listagem">
              {usuarios.map((item) => (
                <li
                  className="admin-container-section-conteudo__content-listagem-item"
                  key={item.id}
                >
                  <div className="box-texto">
                    <h3>{item.nome}</h3>
                  </div>
                  <div className="box-texto">
                    <h3>{item.acessoDescricao}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </section>
    </>
  );
}
