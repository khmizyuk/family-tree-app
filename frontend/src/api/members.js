const API = "http://localhost:8080";

export async function getMembers() {
  return fetch(`${API}/members`).then(res => res.json());
}

export async function addMember(data) {
  return fetch(`${API}/members`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  }).then(res => res.json());
}

export async function getMember(id) {
  return fetch(`${API}/members/${id}`).then(res => res.json());
}

export async function addMemory(id, data) {
  return fetch(`${API}/members/${id}/memories`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(data)
  }).then(res => res.json());
}
export async function updateMember(id, data) {
  return fetch(`${API}/members/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(res => res.json());
}

