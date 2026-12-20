import { readFileSync, writeFileSync, mkdirSync } from "fs";
const M = "android/app/src/main/AndroidManifest.xml";
let m = readFileSync(M, "utf8");
for (const p of ["android.permission.VIBRATE","android.permission.POST_NOTIFICATIONS","android.permission.SCHEDULE_EXACT_ALARM","android.permission.USE_EXACT_ALARM","android.permission.RECEIVE_BOOT_COMPLETED","android.permission.WAKE_LOCK"])
  if (!m.includes(p)) m = m.replace("</manifest>", `    <uses-permission android:name="${p}" />\n</manifest>`);
writeFileSync(M, m);
let s = readFileSync("android/app/src/main/res/values/strings.xml", "utf8")
  .replace(/<string name="app_name">.*?<\/string>/, '<string name="app_name">Đồng hồ</string>')
  .replace(/<string name="title_activity_main">.*?<\/string>/, '<string name="title_activity_main">Đồng hồ</string>');
writeFileSync("android/app/src/main/res/values/strings.xml", s);
let st = readFileSync("android/app/src/main/res/values/styles.xml", "utf8")
  .replace(/(<style name="AppTheme.NoActionBar"[^>]*>)/, `$1\n        <item name="android:statusBarColor">#04050e</item>\n        <item name="android:navigationBarColor">#04050e</item>\n        <item name="android:windowLightStatusBar">false</item>`);
writeFileSync("android/app/src/main/res/values/styles.xml", st);
mkdirSync("android/app/src/main/res/drawable", { recursive: true });
mkdirSync("android/app/src/main/res/mipmap-anydpi-v26", { recursive: true });
writeFileSync("android/app/src/main/res/drawable/ic_launcher_foreground.xml", `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108"><path android:pathData="M54,28 a26,26 0 1,0 0.01,0 z" android:strokeColor="#FFFFFF" android:strokeWidth="5" android:fillColor="#00000000"/><path android:pathData="M54,42 L54,54 L65,60" android:strokeColor="#9FD0FF" android:strokeWidth="5" android:strokeLineCap="round" android:strokeLineJoin="round" android:fillColor="#00000000"/><path android:pathData="M36,26 L31,31 M72,26 L77,31" android:strokeColor="#FFFFFF" android:strokeWidth="4" android:strokeLineCap="round"/></vector>`);
writeFileSync("android/app/src/main/res/values/ic_launcher_background.xml", `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#0A1030</color></resources>`);
const ad = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@drawable/ic_launcher_foreground"/></adaptive-icon>`;
writeFileSync("android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml", ad);
writeFileSync("android/app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml", ad);
writeFileSync("android/app/src/main/res/drawable/ic_stat_clock.xml", `<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24"><path android:pathData="M12,3.5 a8.5,8.5 0 1,0 0.01,0 z" android:strokeColor="#FFFFFF" android:strokeWidth="2" android:fillColor="#00000000"/><path android:pathData="M12,7.5 L12,12 L15.5,14" android:strokeColor="#FFFFFF" android:strokeWidth="2" android:strokeLineCap="round" android:strokeLineJoin="round" android:fillColor="#00000000"/></vector>`);
console.log("patched");
