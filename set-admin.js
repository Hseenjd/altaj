// يشتغل على جهازك فقط (لا ترفعه على GitHub!)
// 1) Firebase Console ← Project settings ← Service accounts ← Generate new private key → احفظه باسم serviceAccount.json
// 2) npm i firebase-admin   ثم:   node set-admin.js you@example.com
const admin = require("firebase-admin");
admin.initializeApp({ credential: admin.credential.cert(require("./serviceAccount.json")) });
const email = process.argv[2];
if (!email) { console.log("استخدم: node set-admin.js email"); process.exit(1); }
(async () => {
  const u = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(u.uid, { admin: true });
  await admin.auth().revokeRefreshTokens(u.uid);
  console.log("تم منح صلاحية الأدمن لـ", email, "- سجّل دخول من جديد.");
})();
