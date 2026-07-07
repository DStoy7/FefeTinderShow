// ============================================================================
//  FIREBASE CONFIG  —  edit this file once, then never again.
// ============================================================================
//
//  Setup (takes ~5 minutes, all free):
//
//  1. Go to https://console.firebase.google.com and click "Add project".
//     Give it any name (e.g. "profile-rater"). You can skip Google Analytics.
//
//  2. On the project home, click the </> "Web" icon to add a Web App.
//     Give it a nickname, click "Register app".
//
//  3. Firebase shows you a "firebaseConfig" object. Copy the values into the
//     object below (replace every PASTE_... placeholder).
//
//  4. In the left menu open  Build → Realtime Database  → "Create Database".
//     Pick a location, then choose "Start in TEST MODE" for now, and click
//     Enable. (We tighten the rules in the README — see database.rules.json.)
//
//  5. Copy the "databaseURL" it shows (looks like
//     https://your-project-default-rtdb.firebaseio.com ) into the field below.
//
//  That's it. Both index.html (the form) and admin.html (the panel) read
//  this one file.
// ============================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyDhLvVabhPXs-nJDrEOQlQyRCwb-1gbLlk",
  authDomain: "fefetequila-14dbc.firebaseapp.com",
  databaseURL: "https://fefetequila-14dbc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fefetequila-14dbc",
  storageBucket: "fefetequila-14dbc.firebasestorage.app",
  messagingSenderId: "421111630701",
  appId: "1:421111630701:web:a8d0aefcf6f93bb7692864",
  measurementId: "G-MLWK7KYK99",
};

// The password the streamer types to open the admin panel.
// NOTE: this is light protection only (it lives in public code), enough to keep
// casual viewers out of the panel. Change it to whatever you like.
export const ADMIN_PASSWORD = "changeme";
