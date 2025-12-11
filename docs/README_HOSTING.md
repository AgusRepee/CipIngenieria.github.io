# 🚀 Guía Rápida de Hosting - Hostinger

## ✅ Estado del Proyecto

El sitio está **100% listo para producción** en Hostinger. Todos los archivos están optimizados y configurados.

## 📦 Archivos a Subir

Sube **TODOS** estos archivos a la raíz de `public_html` en Hostinger:

### Archivos en la raíz:
- ✅ `index.html`
- ✅ `servicios.html`
- ✅ `nosotros.html`
- ✅ `robots.txt`
- ✅ `sitemap.xml`
- ✅ `.htaccess`

### Carpeta completa:
- ✅ `assets/` (con toda su estructura interna)

## 🔧 Configuración Rápida

### 1. Subir Archivos
1. Accede a **File Manager** en Hostinger
2. Ve a `public_html`
3. Sube todos los archivos y la carpeta `assets`

### 2. Activar SSL
1. Ve a **SSL** en el panel
2. Activa el certificado gratuito
3. Espera 5-10 minutos

### 3. Activar HTTPS (después de SSL)
Edita `.htaccess` y descomenta estas líneas (quita el `#`):
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### 4. Verificar
- Visita tu sitio: `https://tudominio.com`
- Prueba todas las páginas
- Prueba el formulario de contacto
- Verifica que las imágenes se muestren

## ⚙️ Configuraciones Ya Incluidas

✅ **SEO Optimizado**
- Meta tags completos
- Schema.org structured data
- Open Graph tags
- Sitemap y robots.txt

✅ **Performance**
- Compresión GZIP
- Cache de navegador
- Headers de seguridad

✅ **Funcionalidades**
- Formulario de contacto (EmailJS)
- Chatbot interactivo
- Búsqueda funcional
- Navegación con scroll spy

## 📝 Notas Importantes

1. **Dominio**: Si tu dominio es diferente a `www.ingenieriacip.com.ar`, actualiza las URLs en:
   - Meta tags de todas las páginas HTML
   - `sitemap.xml`
   - `robots.txt`

2. **EmailJS**: Ya está configurado con:
   - Service ID: `service_m3omcd9`
   - Template ID: `template_wuvhd1g`
   - Public Key: `zouUYsE9kXyNMEx3d`
   - Email destino: `arepecka.cip@gmail.com`

3. **PDF**: El botón "Ver presentación" requiere el archivo en `assets/docs/CIP Consultoría & Ingeniería.pdf`

## 🆘 Problemas Comunes

**Imágenes no se muestran**
→ Verifica que la carpeta `assets/images/` esté completa

**Formulario no funciona**
→ Abre la consola del navegador (F12) y verifica errores

**Páginas dan 404**
→ Verifica que los archivos HTML estén en la raíz de `public_html`

**CSS/JS no carga**
→ Verifica que la carpeta `assets` esté completa con su estructura

## 📞 Siguiente Paso

Después de subir, registra tu sitio en:
- **Google Search Console**: https://search.google.com/search-console
- Envía el sitemap: `https://tudominio.com/sitemap.xml`

---

**¡Listo para producción!** 🎉

