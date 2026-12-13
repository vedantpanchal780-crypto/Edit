// Adds Android permissions to the generated project (needed to read the model in /sdcard/Download)
const fs = require('fs');
const file = 'android/app/src/main/AndroidManifest.xml';
const perms = ['INTERNET', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE', 'MANAGE_EXTERNAL_STORAGE'];
let xml = fs.readFileSync(file, 'utf8');
const add = perms.filter(p => !xml.includes(`android.permission.${p}"`))
  .map(p => `    <uses-permission android:name="android.permission.${p}" />\n`).join('');
xml = xml.replace('<application', add + '    <application android:requestLegacyExternalStorage="true"');
fs.writeFileSync(file, xml);
