# Z-Project Workplace
# صورة خفيفة: مش عليها ملفات المستخدمين — الملفات في تخزين خارجي
FROM node:22-slim

WORKDIR /app

COPY package.json ./
COPY server ./server
COPY js ./js
COPY css ./css
COPY fonts ./fonts
COPY index.html ./
COPY data ./data
COPY keep-alive.js ./
COPY start.sh ./
RUN chmod +x start.sh

ENV PORT=8080
ENV NODE_ENV=production

EXPOSE 8080

# تشغيل السيرفر + keep-alive معًا لمنع نوم السيرفر المجاني
CMD ["bash", "start.sh"]
