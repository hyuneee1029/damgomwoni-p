// 웹 앱에 공개되는 Firebase 설정만 넣습니다. 서비스 계정 키는 넣지 않습니다.
// apiKey는 Firebase 콘솔의 웹 앱 설정에 있는 값입니다. 이 저장소에는 전달되지 않았습니다.
window.DAMGOM_FIREBASE = {
  apiKey: "AIzaSyCDZkJKAz1h6UFKOuiNfXiFUKtDfvg4Ixc",
  authDomain: "pa-graduation-checker-ef61d.firebaseapp.com",
  projectId: "pa-graduation-checker-ef61d",
  storageBucket: "pa-graduation-checker-ef61d.firebasestorage.app",
  messagingSenderId: "808896125618",
  appId: "1:808896125618:web:a221eb9221b73bd95c07ab"
};

(function () {
  var config = window.DAMGOM_FIREBASE || {};
  window.DAMGOM_FIREBASE_READY = false;
  window.DAMGOM_AUTH = null;
  window.DAMGOM_FIRESTORE = null;

  if (!window.firebase || typeof firebase.initializeApp !== "function") {
    return;
  }
  if (!config.apiKey || !config.projectId) {
    return;
  }
  if (typeof firebase.auth !== "function" || typeof firebase.firestore !== "function") {
    return;
  }

  if (!firebase.apps.length) {
    firebase.initializeApp(config);
  }

  window.DAMGOM_AUTH = firebase.auth();
  window.DAMGOM_FIRESTORE = firebase.firestore();
  window.DAMGOM_FIREBASE_READY = true;
})();
