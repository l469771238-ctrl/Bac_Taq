'use strict';
/**
 * Z-Project Workplace — Keep-Alive Bot
 * يطلب صفحة /api/health كل 10 دقايق علشان يمنع السيرفر المجاني من النوم (spin down)
 * شغله جنب السيرفر principal على أي استضافة مجانية (Render Free، Koyeb، إلخ)
 */

const http = require('node:http');

const BASE = process.env.KEEP_ALIVE_BASE || 'http://localhost:' + (process.env.PORT || 8080);
const INTERVAL_MS = Number(process.env.KEEP_ALIVE_INTERVAL_MS || 600000); // 10 دقايق
const PATH = '/api/health';

let failures = 0;

function ping() {
  const req = http.get(BASE + PATH, (res) => {
    let data = '';
    res.on('data', (c) => { data += c; });
    res.on('end', () => {
      failures = 0;
      const now = new Date().toISOString();
      try {
        const j = JSON.parse(data);
        console.log(`[${now}] Keep-Alive OK — الحالة: ${j.ok ? 'حية' : 'مشكلة'} · الطلاب: ${j.students ?? 0} · البناء: ${j.build ?? '?'}`);
      } catch (e) {
        console.log(`[${now}] Keep-Alive استجاب (케이س غير متوقع) — الكود: ${res.statusCode}`);
      }
    });
  });

  req.on('error', (e) => {
    failures++;
    const now = new Date().toISOString();
    console.log(`[${now}] Keep-Alive فشل (محاولة #${failures}) — ${e.message}`);
    if (failures >= 5) {
      console.log(`[${now}] ⚠️ keep-alive فشل 5 مرات متتالية — السيرفر قد يكون نام`);
    }
  });

  req.setTimeout(15000, () => {
    req.destroy(new Error('انتهت مهلة الطلب'));
  });
}

function start() {
  console.log(`🤖 Keep-Alive Started — الهدف: ${BASE}${PATH} · كل ${INTERVAL_MS / 60000} دقيقة`);
  ping(); // طلب فوري عند التشغيل
  setInterval(ping, INTERVAL_MS);
}

if (require.main === module) {
  start();
}

module.exports = { start, ping };
