import os from "node:os";
import { execSync } from "node:child_process";

function detectLanIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return null;
}

const ip = detectLanIp();
const port = process.env.PORT || "3000";

if (!ip) {
  console.error("Gagal mendeteksi IPv4 jaringan lokal (Wi-Fi/LAN).");
  console.error("Jalankan manual: CAPACITOR_SERVER_URL=http://<IP-ANDA>:3000 npm run cap:sync");
  process.exit(1);
}

const serverUrl = `http://${ip}:${port}`;
console.log(`Menyinkronkan Capacitor Android & iOS ke server lokal: ${serverUrl}`);

execSync("npx cap sync", {
  stdio: "inherit",
  env: {
    ...process.env,
    CAPACITOR_SERVER_URL: serverUrl,
  },
});
