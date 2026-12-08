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
  const formData = new FormData();
  formData.append("nome", item.nome);
  formData.append("dataAchado", `${item.dataEncontrado}T00:00:00`);
  formData.append("localId", item.localId);
  formData.append("categoriaId", item.categoriaId);
  formData.append("statusId", item.statusId);
  formData.append("descricao", item.descricao);
  formData.append("infoAdd", item.informacoes);

  item.imagens.forEach((foto) => {
    formData.append("fotos", foto);
  });

  const response = await api.post("/itens", formData);

  return response.status;
}

export async function updateItem(id, item) {
  const response = await api.put(`/itens/${id}`, {
    nome: item.nome,
    descricao: item.descricao,
    localId: item.localId,
    statusId: item.statusId,
  });

  return response.status;
}
