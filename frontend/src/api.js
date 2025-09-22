const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080/api";
const API = "http://localhost:8080";

export function authHeader(){
  const b = localStorage.getItem("auth");
  return b ? { Authorization: `Basic ${b}` } : {};
}

export async function me(){
  const r = await fetch(`${API}/api/auth/me`, { headers: authHeader(), credentials: "include" });
  if(!r.ok) throw new Error("Neautorizovan");
  return r.json();
}

export async function mojaGrla(owner){
  const q = owner ? `?owner=${encodeURIComponent(owner)}` : "";
  const r = await fetch(`${API}/api/grla${q}`, { headers: authHeader() });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function getGrlo(id){
  const r = await fetch(`${API}/api/grla/${id}`, { headers: authHeader() });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function updateGrlo(id, data){
  const r = await fetch(`${API}/api/grla/${id}`, { method:"PUT", headers: {"Content-Type":"application/json", ...authHeader()}, body: JSON.stringify(data)});
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function deleteGrlo(id){
  const r = await fetch(`${API}/api/grla/${id}`, { method:"DELETE", headers: { ...authHeader() } });
  if(!r.ok) throw new Error(await r.text());
  return true;
}

export async function kreirajGrlo(data){
  const r = await fetch(`${API}/api/grla`, { method:"POST", headers: {"Content-Type":"application/json", ...authHeader()}, body: JSON.stringify(data)});
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function adminListUsers(){
  const r = await fetch(`${API}/api/admin/users`, { headers: authHeader() });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function adminCreateUser(data){
  const r = await fetch(`${API}/api/admin/users`, { method:"POST", headers: {"Content-Type":"application/json", ...authHeader()}, body: JSON.stringify(data)});
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function getIzvestaj(owner){
  const q = owner ? `?owner=${encodeURIComponent(owner)}` : "";
  const r = await fetch(`${API}/api/izvestaj${q}`, { headers: authHeader() });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export const TipDogadjaja = { TELJENJE:'TELJENJE', OSEMENJAVANJE:'OSEMENJAVANJE', POTVRDJENA_STEONOST:'POTVRDJENA_STEONOST', ZASUSENJE:'ZASUSENJE' };

export async function dodajDogadjaj(grloId, data, opts = {}){
  const q = opts && opts.force ? `?force=true` : '';
  const r = await fetch(`${API}/api/dogadjaji/${grloId}${q}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(data)
  });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function dodajDogadjajBulk(payload){
  const r = await fetch(`${API}/api/dogadjaji/bulkByBroj`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(payload)
  });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}


export async function dogadjajiZaGrlo(grloId){
  const r = await fetch(`${API}/api/dogadjaji/${grloId}`, { headers: { ...authHeader() } });
  if(!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function obrisiDogadjaj(dogadjajId){
  const r = await fetch(`${API}/api/dogadjaji/event/${dogadjajId}`, { method: "DELETE", headers: { ...authHeader() } });
  if(!r.ok) throw new Error(await r.text());
  return true;
}

export async function adminOwners(){ const r = await fetch(BASE+'/admin/owners', {credentials:'include'}); if(!r.ok) throw new Error(await r.text()); return await r.json(); }
export async function grlaZa(owner){ const r = await fetch(BASE+'/admin/grla?owner='+encodeURIComponent(owner), {credentials:'include'}); if(!r.ok) throw new Error(await r.text()); return await r.json(); }
