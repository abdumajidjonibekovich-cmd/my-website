/*
  1) Supabase project URL va anon/public key qiymatlarini Supabase Dashboard > Project Settings > API dan oling.
  2) Bu faylga faqat anon/public key qo'ying. service_role keyni HECH QACHON brauzerga yozmang.
  3) Firebase config push notifications uchun ixtiyoriy. Hozircha bo'sh qoldirishingiz mumkin.
*/
window.APP_CONFIG = {
  SUPABASE_URL: "PASTE_YOUR_SUPABASE_PROJECT_URL_HERE",
  SUPABASE_ANON_KEY: "PASTE_YOUR_SUPABASE_ANON_PUBLIC_KEY_HERE",
  FIREBASE_CONFIG: null
  // Firebase push notifications qo'shmoqchi bo'lsangiz, Firebase Console'dagi web app config bilan to'ldiring.
};