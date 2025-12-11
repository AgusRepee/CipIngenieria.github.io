# ✅ Checklist Final para Hosting en Hostinger

## 📁 Estructura de Archivos a Subir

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
    │   ├── puestaAtierra.png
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

## ✅ Verificaciones Pre-Deployment

### 1. Archivos HTML
- [x] `index.html` - Página principal completa
- [x] `servicios.html` - Página de servicios completa
- [x] `nosotros.html` - Página sobre nosotros completa
- [x] Todas las rutas de imágenes son relativas (`assets/images/...`)
- [x] Todas las rutas de CSS/JS son relativas (`assets/css/...`, `assets/js/...`)
- [x] Enlaces entre páginas funcionan correctamente

### 2. Archivos de Configuración
- [x] `robots.txt` - Configurado correctamente
- [x] `sitemap.xml` - Incluye todas las páginas
- [x] `.htaccess` - Configurado para Hostinger

### 3. SEO y Meta Tags
- [x] Meta tags completos en todas las páginas
- [x] Schema.org structured data implementado
- [x] Open Graph tags para redes sociales
- [x] URLs canónicas configuradas
- [x] Favicon configurado

### 4. Funcionalidades
- [x] Formulario de contacto con EmailJS
- [x] Chatbot funcional
- [x] Búsqueda funcional
- [x] Navegación con scroll spy
- [x] Botón PDF configurado

### 5. Optimizaciones
- [x] Compresión GZIP en `.htaccess`
- [x] Cache de navegador configurado
- [x] Headers de seguridad
- [x] UTF-8 encoding

## 🔧 Configuraciones Post-Deployment

### 1. Actualizar URLs (si el dominio es diferente)
Si tu dominio NO es `www.ingenieriacip.com.ar`, actualiza en:
- `index.html` - Líneas 22, 26, 29, 37, 40, 58, 59, 60, 143, 144
- `servicios.html` - Líneas 16, 20, 23, 27, 30
- `nosotros.html` - Líneas 16, 20, 23, 27, 30, 47
- `sitemap.xml` - Todas las URLs
- `robots.txt` - Línea 8

### 2. Activar HTTPS
Una vez que tengas SSL activo en Hostinger:
1. Descomenta las líneas de redirección HTTPS en `.htaccess`
2. Actualiza todas las URLs de `http://` a `https://`

### 3. Verificar EmailJS
Las credenciales ya están configuradas en `assets/js/script.js`:
- Service ID: `service_m3omcd9`
- Template ID: `template_wuvhd1g`
- Public Key: `zouUYsE9kXyNMEx3d`
- Email destino: `arepecka.cip@gmail.com`

## 🚀 Pasos de Deployment

1. **Subir archivos vía FTP o File Manager**
   - Sube todos los archivos HTML a la raíz de `public_html`
   - Sube la carpeta `assets` completa manteniendo la estructura

2. **Verificar permisos**
   - Archivos: 644
   - Carpetas: 755

3. **Activar SSL**
   - Ve a SSL en el panel de Hostinger
   - Activa certificado gratuito

4. **Probar el sitio**
   - Visita todas las páginas
   - Prueba el formulario
   - Verifica imágenes
   - Prueba navegación

5. **Configurar Google Search Console**
   - Registra el sitio
   - Envía sitemap: `https://tudominio.com/sitemap.xml`

## ⚠️ Problemas Comunes

### Imágenes no se muestran
- Verifica que la carpeta `assets/images/` esté completa
- Verifica permisos de archivos (644)

### Formulario no funciona
- Verifica que EmailJS esté cargado (consola del navegador)
- Verifica credenciales en `script.js`

### Páginas dan 404
- Verifica que los archivos estén en la raíz de `public_html`
- Verifica que `index.html` esté presente

### CSS/JS no carga
- Verifica rutas relativas en HTML
- Verifica que la carpeta `assets` esté completa

## 📝 Notas Finales

- El sitio está optimizado para SEO
- Todas las rutas son relativas (funcionan en cualquier dominio)
- El `.htaccess` está configurado para Hostinger
- El sitemap incluye todas las páginas
- El robots.txt permite indexación

¡Listo para producción! 🎉

