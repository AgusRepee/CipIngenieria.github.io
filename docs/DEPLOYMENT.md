# Guía de Deployment - CIP Consultoría & Ingeniería

## 📋 Checklist Pre-Deployment

### ✅ Archivos Necesarios
- [x] `index.html` - Página principal
- [x] `servicios.html` - Página de servicios
- [x] `nosotros.html` - Página sobre nosotros
- [x] `robots.txt` - Configuración para buscadores
- [x] `sitemap.xml` - Mapa del sitio
- [x] `.htaccess` - Configuración del servidor
- [x] `assets/` - Carpeta con CSS, JS e imágenes

### 🔧 Configuraciones a Verificar

#### 1. Dominio y URLs
Antes de subir, verifica que el dominio sea correcto. Si tu dominio es diferente a `www.ingenieriacip.com.ar`, actualiza:
- URLs canónicas en todas las páginas HTML
- URLs en `sitemap.xml`
- URLs en `robots.txt`
- URLs en Schema.org (meta tags)

#### 2. SSL/HTTPS
Una vez configurado el SSL en Hostinger, descomenta las líneas de redirección HTTPS en `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

#### 3. EmailJS
Verifica que las credenciales de EmailJS estén correctas en `assets/js/script.js`:
- Service ID: `service_m3omcd9`
- Template ID: `template_wuvhd1g`
- Public Key: `zouUYsE9kXyNMEx3d`

## 🚀 Pasos para Subir a Hostinger

### Paso 1: Acceder al File Manager
1. Inicia sesión en tu panel de Hostinger
2. Ve a **File Manager** o **Administrador de Archivos**
3. Navega a la carpeta `public_html` (o la carpeta raíz de tu dominio)

### Paso 2: Subir Archivos
1. **Sube todos los archivos HTML** a la raíz:
   - `index.html`
   - `servicios.html`
   - `nosotros.html`
   - `robots.txt`
   - `sitemap.xml`
   - `.htaccess`

2. **Sube la carpeta `assets`** completa con su estructura:
   ```
   public_html/
   ├── index.html
   ├── servicios.html
   ├── nosotros.html
   ├── robots.txt
   ├── sitemap.xml
   ├── .htaccess
   └── assets/
       ├── css/
       │   └── styles.css
       ├── js/
       │   └── script.js
       ├── images/
       │   ├── image.png
       │   ├── imagecopy.png
       │   ├── QUIENESSOMOS.png
       │   ├── medicion.png
       │   ├── impacto-medioambiental.png
       │   ├── auditoria.png
       │   └── clientes/
       │       ├── alce herrajes.png
       │       ├── campo austral.png
       │       ├── colgate.png
       │       ├── goodpark.png
       │       ├── indusmacer.png
       │       ├── mecanizado.png
       │       ├── montagne.png
       │       ├── murialdo.png
       │       ├── scarpati.png
       │       ├── serenisima.png
       │       ├── tecmade.png
       │       └── zanella.png
       └── docs/
           └── CIP Consultoría & Ingeniería.pdf
   ```

### Paso 3: Verificar Permisos
- Archivos HTML: `644`
- Carpetas: `755`
- `.htaccess`: `644`

### Paso 4: Configurar Dominio
1. En el panel de Hostinger, asegúrate de que tu dominio apunte a `public_html`
2. Si usas subdominio, configura la ruta correcta

### Paso 5: Activar SSL
1. Ve a **SSL** en el panel de Hostinger
2. Activa SSL gratuito (Let's Encrypt)
3. Espera a que se active (puede tardar unos minutos)
4. Descomenta las líneas de redirección HTTPS en `.htaccess`

### Paso 6: Verificar Funcionamiento
1. Visita tu sitio: `https://tudominio.com`
2. Verifica que todas las páginas carguen correctamente
3. Prueba el formulario de contacto
4. Verifica que las imágenes se muestren
5. Prueba la navegación entre páginas

## 🔍 Post-Deployment

### 1. Google Search Console
1. Registra tu sitio en [Google Search Console](https://search.google.com/search-console)
2. Verifica la propiedad del sitio
3. Envía el sitemap: `https://tudominio.com/sitemap.xml`

### 2. Verificar SEO
- Usa [Google Rich Results Test](https://search.google.com/test/rich-results) para verificar Schema.org
- Verifica meta tags con herramientas SEO
- Comprueba que `robots.txt` sea accesible

### 3. Performance
- Verifica velocidad con [PageSpeed Insights](https://pagespeed.web.dev/)
- Optimiza imágenes si es necesario
- Verifica que la compresión GZIP esté activa

## ⚠️ Notas Importantes

1. **Dominio**: Si tu dominio es diferente, actualiza todas las URLs en:
   - Meta tags (canonical, og:url, twitter:url)
   - Schema.org JSON-LD
   - sitemap.xml
   - robots.txt

2. **EmailJS**: El formulario de contacto requiere EmailJS. Verifica que las credenciales estén correctas.

3. **PDF**: El botón "Ver presentación" requiere que el archivo PDF esté en `assets/docs/`

4. **Backup**: Siempre haz backup antes de hacer cambios en producción.

## 📞 Soporte

Si encuentras problemas:
- Verifica los logs de error en el panel de Hostinger
- Revisa que todos los archivos se hayan subido correctamente
- Verifica permisos de archivos y carpetas
- Asegúrate de que `.htaccess` esté en la raíz

