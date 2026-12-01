import api from "../api/api";

export async function getLocais() {
  const response = await api.get("/locais");

  return response.data;
}

export async function createLocal(local) {
  const response = await api.post("/locais", local);

  return response.status;
}

export async function updateLocal(id, local, situacao) {
  const response = await api.put(`/locais/${id}`, { local, situacao });

  return response.status;
}
