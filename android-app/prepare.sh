#!/usr/bin/env bash
# يجهّز ملفات التطبيق (www) من نسخة الويب، ويحط الرسايل الصوتية كأصوات إشعارات
set -euo pipefail
cd "$(dirname "$0")"
ROOT=..
rm -rf www && mkdir -p www/voice
cp "$ROOT"/index.html "$ROOT"/privacy.html "$ROOT"/manifest.webmanifest "$ROOT"/icon-192.png "$ROOT"/icon-512.png www/
cp "$ROOT"/voice/*.mp3 www/voice/
cp node_modules/@capacitor/core/dist/capacitor.js www/capacitor.js
cp node_modules/@capacitor/local-notifications/dist/plugin.js www/local-notifications.js
# نحمّل Capacitor قبل سكربت التطبيق
python3 - <<'PY'
p="www/index.html";s=open(p,encoding="utf-8").read()
tag='<script src="capacitor.js"></script><script src="local-notifications.js"></script>\n'
i=s.index("<script>")
s=s[:i]+tag+s[i:]
open(p,"w",encoding="utf-8").write(s)
PY
# أصوات الإشعارات لازم تبقى في res/raw
if [ -d android/app/src/main/res ]; then
  mkdir -p android/app/src/main/res/raw
  cp "$ROOT"/voice/rm_*.mp3 android/app/src/main/res/raw/
fi
echo "www ready: $(ls www | wc -l) files, $(ls www/voice | wc -l) voice clips"
