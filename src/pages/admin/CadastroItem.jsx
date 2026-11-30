import { adminMenu } from "../../config/menu";
import SideBar from "../../components/SideBar";

export default function CadastroItem() {
  const optionsCategoria = [
    {
      value: "Eletrônicos (Celular, Notebook, Carregador)",
      label: "Eletrônicos",
    },
    { value: "Documentos (RG, CNH, Carteirinha)", label: "Documentos" },
    { value: "Vestuário (Casaco, Boné, Mochila)", label: "Vestuário" },
    { value: "Chaves e Chaveiros", label: "Chaves" },
    { value: "Outros", label: "Outros" },
  ];

  const optionsLocal = [
    { value: "Salas de Aula", label: "Salas de Aula" },
    { value: "Laboratórios", label: "Laboratórios" },
    { value: "Biblioteca", label: "Biblioteca" },
    { value: "Cantina / Lanchonete", label: "Cantina" },
    { value: "Pátio / Área de Convivência", label: "Pátio" },
  ];

  const optionsStatus = [
    { value: "DISPONIVEL", label: "Disponível" },
    { value: "DEVOLUÇÃO", label: "Em devolução" },
    { value: "EM ANÁLISE", label: "Em análise" },
    { value: "REIVINDICADO", label: "Reivindicado" },
    { value: "INDISPONÍVEL", label: "Indisponível" },
  ];
  return (
    <>
      {/* {loading && <Loading />} */}
      <section className="admin-container-section">
        <SideBar items={adminMenu} perfil="Administrador" />
        <main className="admin-container-section-conteudo">
          <header className="admin-container-section-conteudo__header">
            <h1>Perfil Administrador: Cadastro de Item</h1>
          </header>

          <form className="formulario-cadastro">
            <div className="box-principal">
              <div className="linha-um">
                <input
                  type="text"
                  placeholder="Nome do Item"
                  className="nome-input"
                />
                <input
                  type="date"
                  placeholder="Data que foi encontrado"
                  className="data-input"
                />
              </div>

              <div className="linha-dois">
                <select className="local-select">
                  <option value="">
                    Selecione o local que o item foi encontrado
                  </option>
                  {optionsLocal.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <select className="categoria-select">
                  <option value="">Selecione a categoria do item</option>
                  {optionsCategoria.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <select className="status-select">
                  <option value="">Selecione o status do item</option>
                  {optionsStatus.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="linha-tres">
                <textarea
                  className="informacoes-input"
                  name=""
                  id=""
                  placeholder="Informações adicionais"
                />
              </div>
              <div className="linha-quatro">
                <input
                  className="upload-input"
                  type="file"
                  accept=".png, .jpg, .jpeg"
                  multiple
                  placeholder="Faça o upload de imagens do item"
                />
              </div>
            </div>

            <div className="box-lateral">
              <textarea
                className="descricao-input"
                name=""
                id=""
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
