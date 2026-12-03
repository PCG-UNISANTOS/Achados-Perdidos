import api from "../api/api";

export async function getStatus() {
  const response = await api.get("/status");

  return response.data;
}

export async function createStatus(status) {
  const response = await api.post("/status", {
    statusSet: status,
  });

  return response.status;
}

export async function updateStatus(id, status) {
  const response = await api.put(`/status/${id}`, {
    statusSet: status,
  });

  return response.status;
}
