#!/bin/bash
# Z-Project Workplace — Start Script
# يشغل السيرفر principal + keep-alive bot جنب بعض
set -e

# تشغيل السيرفر في الخلفية
node server/index.js &
SERVER_PID=$!

# تشغيل keep-alive في المقدمة (يتصل بالرابط الخارجي كل 10 دقايق)
node keep-alive.js &
KEEP_ALIVE_PID=$!

# عند إغلاق السكربت، نُغلق cả العمليتين
cleanup() {
  kill $SERVER_PID $KEEP_ALIVE_PID 2>/dev/null
  wait
}
trap cleanup EXIT

# انتظار أي من العمليتين تنتهي
wait -n
