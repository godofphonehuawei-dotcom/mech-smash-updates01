package com.godofphonehuaweidotcom.mechsmash;

import android.app.Activity;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.graphics.Color;
import android.view.Gravity;
import org.json.JSONObject;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;

public class MainActivity extends Activity {
    private static final String BASE_URL = "https://godofphonehuawei-dotcom.github.io/mech-smash-updates01/";
    private static final String MANIFEST_URL = "https://raw.githubusercontent.com/godofphonehuawei-dotcom/mech-smash-updates01/main/manifest.json";
    private static final String ASSET_VERSION = "1.5.3.x19";
    private WebView webView;
    private TextView status;
    private Button updateButton;
    private final Handler main = new Handler(Looper.getMainLooper());
    private File gameFile;
    private volatile boolean checking = false;
    private String installedVersion = ASSET_VERSION;

    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.BLACK);
        LinearLayout bar = new LinearLayout(this);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setPadding(12, 4, 12, 4);
        bar.setBackgroundColor(Color.rgb(8, 19, 34));
        status = new TextView(this);
        status.setText("MECH SMASH • กำลังเริ่มต้น");
        status.setTextColor(Color.WHITE);
        status.setTextSize(12);
        bar.addView(status, new LinearLayout.LayoutParams(0, 42, 1));
        updateButton = new Button(this);
        updateButton.setText("ตรวจอัปเดต");
        updateButton.setTextSize(11);
        updateButton.setOnClickListener(v -> checkForUpdate());
        bar.addView(updateButton, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT, 42));
        root.addView(bar);
        webView = new WebView(this);
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadsImagesAutomatically(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setSupportMultipleWindows(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient());
        root.addView(webView, new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, 0, 1));
        setContentView(root);
        gameFile = new File(getFilesDir(), "game/index.html");
        try {
            if (!gameFile.exists()) copyBundledGame();
            // Read the actual version embedded in the installed HTML.
            // A hard-coded x19 fallback can incorrectly hide updates on older installs.
            installedVersion = detectGameVersion(readGame());
            getPreferences(MODE_PRIVATE).edit().putString("game_version", installedVersion).apply();
            loadInstalledGame();
        } catch (Exception e) {
            status.setText("เปิดเกมไม่สำเร็จ: " + e.getMessage());
        }
        checkForUpdate();
    }

    private void copyBundledGame() throws Exception {
        File dir = gameFile.getParentFile();
        if (!dir.exists() && !dir.mkdirs()) throw new IOException("สร้างโฟลเดอร์เกมไม่ได้");
        File temp = new File(dir, "index.html.tmp");
        try (InputStream in = getAssets().open("game/index.html");
             OutputStream out = new FileOutputStream(temp)) {
            byte[] buffer = new byte[16384]; int n;
            while ((n = in.read(buffer)) != -1) out.write(buffer, 0, n);
        }
        if (!temp.renameTo(gameFile)) throw new IOException("ติดตั้งไฟล์เกมเริ่มต้นไม่ได้");
    }

    private String readGame() throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (InputStream in = new FileInputStream(gameFile)) {
            byte[] b = new byte[16384]; int n;
            while ((n = in.read(b)) != -1) out.write(b, 0, n);
        }
        return out.toString("UTF-8");
    }

    private String detectGameVersion(String html) {
        String key = "MECH_SMASH_APP_VERSION";
        int p = html == null ? -1 : html.indexOf(key);
        if (p < 0) return "0.0.0";
        int eq = html.indexOf('=', p + key.length());
        if (eq < 0) return "0.0.0";
        int q1 = html.indexOf('\\'', eq);
        int q2 = html.indexOf('"', eq);
        int q;
        if (q1 < 0) q = q2;
        else if (q2 < 0) q = q1;
        else q = Math.min(q1, q2);
        if (q < 0) return "0.0.0";
        char quote = html.charAt(q);
        int end = html.indexOf(quote, q + 1);
        return end > q ? html.substring(q + 1, end) : "0.0.0";
    }

    private void loadInstalledGame() throws Exception {
        webView.loadDataWithBaseURL(BASE_URL, readGame(), "text/html", "UTF-8", null);
        status.setText("MECH SMASH • เกมในเครื่อง");
    }

    private String requestText(String address) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection();
        c.setConnectTimeout(12000); c.setReadTimeout(20000);
        c.setRequestProperty("Cache-Control", "no-cache");
        try {
            int code = c.getResponseCode();
            if (code < 200 || code >= 300) throw new IOException("HTTP " + code);
            try (InputStream in = c.getInputStream(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
                byte[] b = new byte[16384]; int n;
                while ((n = in.read(b)) != -1) out.write(b, 0, n);
                return out.toString("UTF-8");
            }
        } finally { c.disconnect(); }
    }

    private String sha256(File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new FileInputStream(f)) {
            byte[] b = new byte[16384]; int n;
            while ((n = in.read(b)) != -1) md.update(b, 0, n);
        }
        StringBuilder s = new StringBuilder();
        for (byte v : md.digest()) s.append(String.format("%02x", v & 0xff));
        return s.toString();
    }

    private void downloadAndInstall(String address, String expectedHash) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(address).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(45000);
        c.setRequestProperty("Cache-Control", "no-cache");
        File temp = new File(gameFile.getParentFile(), "index.html.download");
        try {
            int code = c.getResponseCode();
            if (code < 200 || code >= 300) throw new IOException("ดาวน์โหลดไม่สำเร็จ HTTP " + code);
            try (InputStream in = c.getInputStream(); OutputStream out = new FileOutputStream(temp)) {
                byte[] b = new byte[16384]; int n;
                while ((n = in.read(b)) != -1) out.write(b, 0, n);
            }
        } finally { c.disconnect(); }
        if (!sha256(temp).equalsIgnoreCase(expectedHash)) {
            temp.delete(); throw new IOException("ตรวจสอบ SHA-256 ไม่ผ่าน");
        }
        File backup = new File(gameFile.getParentFile(), "index.html.previous");
        if (gameFile.exists() && !gameFile.renameTo(backup)) {
            temp.delete(); throw new IOException("สำรองไฟล์เกมเดิมไม่ได้");
        }
        if (!temp.renameTo(gameFile)) {
            if (backup.exists()) backup.renameTo(gameFile);
            throw new IOException("บันทึกอัปเดตไม่สำเร็จ");
        }
        if (backup.exists()) backup.delete();
    }

    // Compare each numeric token separately: x18.9 is older than x19, not 189.
    private int compareVersion(String a, String b) {
        java.util.regex.Matcher mx = java.util.regex.Pattern.compile("\\d+").matcher(a == null ? "" : a);
        java.util.regex.Matcher my = java.util.regex.Pattern.compile("\\d+").matcher(b == null ? "" : b);
        java.util.ArrayList<Integer> x = new java.util.ArrayList<>();
        java.util.ArrayList<Integer> y = new java.util.ArrayList<>();
        while (mx.find()) x.add(Integer.parseInt(mx.group()));
        while (my.find()) y.add(Integer.parseInt(my.group()));
        for (int i = 0; i < Math.max(x.size(), y.size()); i++) {
            int p = i < x.size() ? x.get(i) : 0;
            int q = i < y.size() ? y.get(i) : 0;
            if (p != q) return Integer.compare(p, q);
        }
        return 0;
    }

    private void checkForUpdate() {
        if (checking) return;
        checking = true;
        updateButton.setEnabled(false);
        status.setText("กำลังตรวจสอบอัปเดต…");
        new Thread(() -> {
            try {
                JSONObject m = new JSONObject(requestText(MANIFEST_URL));
                String remote = m.optString("gameVersion", "");
                String url = m.optString("gameUrl", "");
                String hash = m.optString("gameSha256", "");
                if (remote.isEmpty() || url.isEmpty() || hash.isEmpty())
                    throw new IOException("Manifest ยังไม่มีข้อมูลไฟล์เกมครบ");
                // Check the installed HTML itself as well as its version.
                // This catches changed game files even when gameVersion was not bumped.
                installedVersion = detectGameVersion(readGame());
                boolean newerVersion = compareVersion(remote, installedVersion) > 0;
                boolean sameVersion = compareVersion(remote, installedVersion) == 0;
                boolean fileChanged = !gameFile.exists() || !sha256(gameFile).equalsIgnoreCase(hash);
                if (newerVersion || (sameVersion && fileChanged)) {
                    downloadAndInstall(url, hash);
                    installedVersion = remote;
                    getPreferences(MODE_PRIVATE).edit().putString("game_version", remote).apply();
                    main.post(() -> {
                        try { loadInstalledGame(); status.setText("อัปเดตเกมเป็น " + remote + " สำเร็จ"); }
                        catch (Exception e) { status.setText("เปิดเกมหลังอัปเดตไม่สำเร็จ"); }
                    });
                } else {
                    main.post(() -> status.setText("MECH SMASH " + installedVersion + " • ล่าสุดแล้ว"));
                }
            } catch (Exception e) {
                main.post(() -> status.setText("ออฟไลน์/ตรวจอัปเดตไม่ได้ • ใช้เกมในเครื่อง"));
            } finally {
                checking = false;
                main.post(() -> updateButton.setEnabled(true));
            }
        }, "mech-smash-updater").start();
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }
    @Override protected void onDestroy() {
        if (webView != null) { webView.destroy(); webView = null; }
        super.onDestroy();
    }
}
