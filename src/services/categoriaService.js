import api from "../api/api";

export async function getCategorias() {
  const response = await api.get("/categorias");

  return response.data;
}

export async function createCategoria(categoria) {
  const response = await api.post("/categorias", {
    nome: categoria,
  });

  return response.status;
}

export async function updateCategoria(id, categoria) {
  const response = await api.put(`/categorias/${id}`, {
    nome: categoria,
  });

  return response.status;
}
