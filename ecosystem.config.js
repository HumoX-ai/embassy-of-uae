// PM2 — Next.js (standalone) uchun namuna.
// Serverdagi haqiqiy konfiguratsiya: /home/app/ecosystem.config.js (Next.js + Spring Boot API).
// Ilova faqat `app` foydalanuvchisi nomidan ishlaydi (root EMAS) va faqat 127.0.0.1 da tinglaydi — tashqi trafik nginx orqali.
//
// Deploy (app foydalanuvchisi):
//   git pull && npm ci && npm run build
//   cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
//   pm2 reload next-app        # cluster: navbat bilan qayta yuklaydi, sayt o'chmaydi
module.exports = {
  apps: [
    {
      name: "next-app",
      cwd: "/var/www/embassy-of-uae/.next/standalone",
      script: "server.js",
      exec_mode: "cluster",
      instances: 2,
      node_args: "--max-old-space-size=384",
      max_memory_restart: "500M",
      autorestart: true,
      min_uptime: "30s",
      max_restarts: 50,
      exp_backoff_restart_delay: 1000,
      kill_timeout: 8000,
      listen_timeout: 15000,
      watch: false,
      merge_logs: true,
      time: true,
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "127.0.0.1",
        NEXT_TELEMETRY_DISABLED: 1,
      },
      out_file: "/home/app/logs/next-out.log",
      error_file: "/home/app/logs/next-error.log",
    },
  ],
};
