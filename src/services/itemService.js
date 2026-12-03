import api from "../api/api";

export async function getItens() {
  const response = await api.get("/itens");

  return response.data;
}

export async function getItemById(id) {
  const response = await api.get(`/itens/${id}`);

  return response.data;
}

export async function deleteItem(id) {
  const response = await api.delete(`/itens/${id}`);

  return response.status;
}

export async function createItem(item) {
  const response = await api.post("/itens", {
    nome: item.nome,
    dataAchado: item.dataAchado,
    localId: item.localId,
    categoriaId: item.categoriaId,
    statusId: item.statusId,
    descricao: item.descricao,
    infoAdd: item.infoAdd,
    fotos: [item.fotos],
  });

  return response.status;
}

export async function registerUser(data) {
  const response = await api.post("/usuario", {
    nome: data.nome,
    email: data.email,
    senha: data.senha,
    // remove mascara
    cpf: data.cpf.replace(/\D/g, ""),
    telefone: data.telefone.replace(/\D/g, ""),
    acessoId: 2,
  });

  return response.data;
}
