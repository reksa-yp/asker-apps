#!/bin/bash
# Membuat dan menandatangani APK dari berkas web di folder WEB.
# Butuh: aapt, dalvik-exchange, zipalign, apksigner, android.jar (API 23), JDK.
#   Ubuntu/Debian: apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
# Naikkan versionCode dan versionName di AndroidManifest.xml setiap rilis.
# Pemakaian: WEB=../../al-quran/app KEYSTORE=/jalur/alquran.jks KEYPASS_FILE=/jalur/sandi.txt ./build.sh $WEB/unduh/Al-Quran-X.Y.apk
set -e
OUT=$(realpath -m "$1"); WEB=$(realpath "$WEB"); cd "$(dirname "$0")"; B=$(mktemp -d)
JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
mkdir -p "$B/gen" "$B/cls" "$B/assets/www"
(cd "$WEB" && cp -r index.html data fonts logo.webp qr-saweria.png icon-192.png "$B/assets/www/")
aapt package -f -m -J "$B/gen" -M AndroidManifest.xml -S res -A "$B/assets" -I "$JAR" -F "$B/a.apk"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d "$B/cls" $(find src "$B/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/cls"
(cd "$B" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$B/a.apk" "$B/b.apk"
apksigner sign --ks "$KEYSTORE" --ks-pass "file:$KEYPASS_FILE" --out "$OUT" "$B/b.apk"
rm -rf "$OUT.idsig" "$B"
apksigner verify --print-certs "$OUT" | grep SHA-256
