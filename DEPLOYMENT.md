# FreeCash Frontend - دليل النشر

## متطلبات النشر

- Node.js 18+
- Docker (اختياري)
- Nginx (للنشر المباشر)

## طرق النشر

### 1. النشر باستخدام Docker (الطريقة المفضلة)

```bash
# بناء وتشغيل الحاوية
docker-compose up -d --build

# أو باستخدام Docker مباشرة
docker build -t freecash-frontend .
docker run -d -p 80:80 freecash-frontend
```

### 2. النشر المباشر

```bash
# تثبيت التبعيات
npm install

# بناء المشروع للإنتاج
npm run build

# تشغيل الخادم المحلي للاختبار
npm run serve
```

### 3. النشر على خادم

```bash
# بناء المشروع
npm run build

# نسخ ملفات build إلى خادم الويب
scp -r build/* user@server:/var/www/html/

# أو استخدام rsync
rsync -av build/ user@server:/var/www/html/
```

## إعدادات البيئة

### ملف .env.production
```
REACT_APP_API_URL=https://api.dumbucks.com/api
REACT_APP_FRONTEND_URL=https://dumbucks.com
REACT_APP_ENV=production
GENERATE_SOURCEMAP=false
INLINE_RUNTIME_CHUNK=false
REACT_APP_NODE_ENV=production
```

## إعدادات Nginx

استخدم الملف `nginx.conf` المرفق للحصول على أفضل أداء وأمان.

## نصائح للأداء

1. **تفعيل الضغط**: تم تفعيل Gzip في إعدادات Nginx
2. **التخزين المؤقت**: تم إعداد cache headers للملفات الثابتة
3. **الأمان**: تم إضافة security headers
4. **Source Maps**: تم إيقافها في الإنتاج لتحسين الأداء

## مراقبة الصحة

- نقطة فحص الصحة: `/health`
- سجلات Docker: `docker logs freecash-frontend`

## استكشاف الأخطاء

### مشاكل شائعة:

1. **خطأ في API**: تحقق من `REACT_APP_API_URL`
2. **مشاكل التوجيه**: تأكد من إعداد `try_files` في Nginx
3. **مشاكل CORS**: تحقق من إعدادات الخادم الخلفي

### أوامر مفيدة:

```bash
# فحص حالة الحاوية
docker ps

# عرض السجلات
docker logs freecash-frontend

# الدخول إلى الحاوية
docker exec -it freecash-frontend sh

# إعادة تشغيل الخدمة
docker-compose restart
```

## التحديثات

```bash
# سحب آخر التحديثات
git pull origin main

# إعادة بناء ونشر
docker-compose up -d --build
```
