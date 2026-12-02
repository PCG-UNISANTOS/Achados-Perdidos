import api from "../api/api";

export async function getCategoria() {
  const response = await api.get("/categoria");

  return response.data;
}

export async function createCategoria(categoria) {
  const response = await api.post("/categoria", categoria);

  return response.status;
}

export async function updateCategoria(id, categoria, situacao) {
  const response = await api.put(`/categoria/${id}`, { categoria, situacao });

  return response.status;
}
