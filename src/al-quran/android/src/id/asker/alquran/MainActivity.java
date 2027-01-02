package id.asker.alquran;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Menampilkan aplikasi web yang tersimpan di dalam APK (assets/www). */
public class MainActivity extends Activity {
    /** Domain cadangan milik Android untuk isi lokal; permintaan ke sini tidak pernah keluar ke internet. */
    static final String HOST = "appassets.androidplatform.net";
    static final String HOME = "https://" + HOST + "/";
    WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(getResources().getColor(R.color.latar));
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Jembatan(), "AlQuranAndroid");
        web.setWebViewClient(new Halaman());
        if (state == null || web.restoreState(state) == null) web.loadUrl(HOME);
    }

    class Jembatan {
        @JavascriptInterface public void salin(final String teks) {
            runOnUiThread(new Runnable() { public void run() {
                ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("Ayat", teks));
            } });
        }
        @JavascriptInterface public void bagikan(final String teks) {
            runOnUiThread(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, teks);
                try { startActivity(Intent.createChooser(i, "Bagikan ayat")); } catch (Exception e) { }
            } });
        }
        /** Menyamakan warna bilah sistem dengan tema di dalam aplikasi. */
        @JavascriptInterface public void tema(final boolean gelap) {
            runOnUiThread(new Runnable() { public void run() {
                getWindow().setStatusBarColor(gelap ? 0xff12482f : 0xff156746);
                getWindow().setNavigationBarColor(gelap ? 0xff0b1611 : 0xff125a3d);
                web.setBackgroundColor(gelap ? 0xff0b1611 : 0xfffbfbf5);
            } });
        }
        @JavascriptInterface public void layar(final boolean menyala) {
            runOnUiThread(new Runnable() { public void run() {
                if (menyala) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            } });
        }
    }

    static String jenis(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".webp")) return "image/webp";
        return "application/octet-stream";
    }

    class Halaman extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = u.getPath() == null || u.getPath().equals("/") ? "/index.html" : u.getPath();
            Map<String, String> h = new HashMap<String, String>();
            h.put("Cache-Control", "no-store");
            try {
                String j = jenis(p);
                boolean teks = j.startsWith("text/") || j.endsWith("json");
                return new WebResourceResponse(j, teks ? "utf-8" : null, 200, "OK", h, getAssets().open("www" + p));
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
            }
        }
        // Dipanggil pada Android 7 ke atas. Tautan ke situs lain dibuka di browser.
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost())) return false;
            if ("https".equals(u.getScheme()))
                try { startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (Exception e) { }
            return true;
        }
    }

    /** Tombol kembali: menutup pop up, lalu ke daftar surah, lalu keluar. Urutannya diatur kembali() di index.html. */
    @Override public void onBackPressed() {
        web.evaluateJavascript("window.kembali?kembali():false", new ValueCallback<String>() {
            public void onReceiveValue(String v) { if (!"true".equals(v)) finish(); }
        });
    }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
