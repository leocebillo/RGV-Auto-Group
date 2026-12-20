/**
 * Firebase web configuration is public by design. Access control belongs in
 * Firestore/Storage Security Rules and authenticated membership checks.
 * Replace these values with the Web App config from this client's Firebase
 * project. Leave apiKey blank to run the local presentation demo.
 */
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

export const firebaseIsConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId &&
  firebaseConfig.storageBucket && firebaseConfig.appId
);
