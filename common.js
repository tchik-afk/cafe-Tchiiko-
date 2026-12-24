import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
export * from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const fb=initializeApp({apiKey:"AIzaSyBsBmttUfs0SVOb3WzOq4-9M84fcjdffDk",authDomain:"cafe-tchiiko.firebaseapp.com",projectId:"cafe-tchiiko",storageBucket:"cafe-tchiiko.firebasestorage.app",messagingSenderId:"652697596320",appId:"1:652697596320:web:8b39091a42617ad21634c5"});
export const db=getFirestore(fb), auth=getAuth(fb);
export const $=s=>document.querySelector(s);
export const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
export const GRACE=3*864e5; // 3 jours : le client peut encore commander
