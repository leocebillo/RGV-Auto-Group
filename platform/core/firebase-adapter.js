/** Loaded only when a client has configured Firebase; demo mode has no CDN dependency. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import * as firestore from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import * as storageApi from "https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js";
import { firebaseConfig } from "./firebase-config.js";
import { createFirestoreVehicleService } from "../modules/vehicle-service.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = firestore.getFirestore(app);
const storage = storageApi.getStorage(app);

export function watchAuth(callback) { return onAuthStateChanged(auth, callback); }
export function signIn(email, password) { return signInWithEmailAndPassword(auth, email, password); }
export function logOut() { return signOut(auth); }
export async function getMembership(uid, tenantId) {
  const ref = firestore.doc(db, "tenants", tenantId, "members", uid);
  const snapshot = await firestore.getDoc(ref);
  if (!snapshot.exists()) throw new Error("Your account does not have access to this client workspace. Ask an administrator to add your account.");
  return snapshot.data();
}
export function vehicleService(tenantId) {
  return createFirestoreVehicleService({ db, storage, firestore, storageApi, tenantId });
}
