/**
 * Firebase web configuration is public by design. Access control belongs in
 * Firestore/Storage Security Rules and authenticated membership checks.
 * Replace these values with the Web App config from this client's Firebase
 * project. Leave apiKey blank to run the local presentation demo.
 */
export const firebaseConfig = {
  apiKey: "AIzaSyAdKdFoQk6IfAHlMNx3JR-tWCvTnrYoKS8",
  authDomain: "rgv-auto-group-aa82a.firebaseapp.com",
  projectId: "rgv-auto-group-aa82a",
  storageBucket: "rgv-auto-group-aa82a.firebasestorage.app",
  messagingSenderId: "953823747548",
  appId: "1:953823747548:web:4a24463080ef178ab8c319"
};

export const firebaseIsConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId &&
  firebaseConfig.storageBucket && firebaseConfig.appId
);
