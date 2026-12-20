/** Shared inventory adapter: local demo fixtures or a tenant-scoped Firestore collection. */
import { demoVehicles } from "./demo-data.js";

const storageKey = (tenantId) => `lc-platform:${tenantId}:vehicles:v1`;
const clone = (value) => JSON.parse(JSON.stringify(value));

export function createDemoVehicleService(tenantId) {
  const read = () => {
    try {
      const saved = localStorage.getItem(storageKey(tenantId));
      if (saved) return JSON.parse(saved);
    } catch (error) { console.warn("Could not read demo inventory", error); }
    return clone(demoVehicles);
  };
  const write = (items) => localStorage.setItem(storageKey(tenantId), JSON.stringify(items));
  try { if (!localStorage.getItem(storageKey(tenantId))) write(clone(demoVehicles)); }
  catch (error) { console.warn("Demo inventory storage is unavailable", error); }
  return {
    mode: "demo",
    async list() { return read().sort((a,b) => String(b.createdAt || "").localeCompare(String(a.createdAt || ""))); },
    async save(vehicle) {
      const items = read();
      const now = new Date().toISOString();
      const record = { ...vehicle, id: vehicle.id || `demo-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`}`, createdAt: vehicle.createdAt || now, updatedAt: now };
      const index = items.findIndex(item => item.id === record.id);
      if (index >= 0) items[index] = record; else items.unshift(record);
      write(items); return record;
    },
    async remove(id) { write(read().filter(item => item.id !== id)); },
    async uploadPhoto() { throw new Error("Photo uploads require Firebase setup. In demo mode, use an image URL instead."); }
  };
}

export function createFirestoreVehicleService({ db, storage, firestore, storageApi, tenantId }) {
  const collectionRef = firestore.collection(db, "tenants", tenantId, "vehicles");
  return {
    mode: "firebase",
    async list() {
      const snapshot = await firestore.getDocs(firestore.query(collectionRef, firestore.orderBy("updatedAt", "desc")));
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
    async save(vehicle) {
      const { id, ...data } = vehicle;
      const payload = { ...data, updatedAt: firestore.serverTimestamp() };
      if (id) {
        await firestore.updateDoc(firestore.doc(collectionRef, id), payload);
        return { id, ...vehicle };
      }
      payload.createdAt = firestore.serverTimestamp();
      const ref = await firestore.addDoc(collectionRef, payload);
      return { id: ref.id, ...vehicle };
    },
    async remove(id) {
      const folder = storageApi.ref(storage, `tenants/${tenantId}/vehicles/${id}`);
      const files = await storageApi.listAll(folder);
      await Promise.all(files.items.map(fileRef => storageApi.deleteObject(fileRef)));
      await firestore.deleteDoc(firestore.doc(collectionRef, id));
    },
    async uploadPhoto(file, vehicleId) {
      if (!file || !file.type.startsWith("image/")) throw new Error("Choose an image file.");
      if (file.size > 10 * 1024 * 1024) throw new Error("Images must be 10 MB or smaller.");
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `tenants/${tenantId}/vehicles/${vehicleId}/${Date.now()}-${safeName}`;
      const ref = storageApi.ref(storage, path);
      await storageApi.uploadBytes(ref, file, { contentType: file.type });
      return storageApi.getDownloadURL(ref);
    }
  };
}
