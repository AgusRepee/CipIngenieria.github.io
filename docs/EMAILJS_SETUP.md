# Configuración de EmailJS para el Formulario de Contacto

## Pasos para configurar el envío de emails

### 1. Crear cuenta en EmailJS
1. Ve a https://www.emailjs.com/
2. Crea una cuenta gratuita (permite hasta 200 emails/mes)
3. Verifica tu email

### 2. Configurar un servicio de email
1. En el dashboard, ve a **Email Services**
2. Haz clic en **Add New Service**
3. Selecciona **Gmail** (o el servicio que prefieras)
4. Conecta tu cuenta de Gmail (arepecka.cip@gmail.com)
5. Copia el **Service ID** (ej: `service_xxxxx`)

### 3. Crear una plantilla de email
1. Ve a **Email Templates**
2. Haz clic en **Create New Template**
3. Usa esta plantilla:

**Subject:**
```
Nuevo contacto desde CIP Consultoría & Ingeniería
```

**Content (HTML):**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8f9fa;
        }
        .container {
            background-color: #ffffff;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #ff480a 0%, #e63d00 100%);
            color: white;
            padding: 20px;
            border-radius: 8px 8px 0 0;
            margin: -30px -30px 30px -30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
        }
        .info-section {
            background-color: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        .info-row {
            display: flex;
            padding: 12px 0;
            border-bottom: 1px solid #e8e8e8;
        }
        .info-row:last-child {
            border-bottom: none;
        }
        .info-label {
            font-weight: 600;
            color: #ff480a;
            min-width: 150px;
            margin-right: 15px;
        }
        .info-value {
            color: #1a1a1a;
            flex: 1;
        }
        .message-section {
            background-color: #fff;
            border-left: 4px solid #ff480a;
            padding: 20px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .message-section h3 {
            color: #ff480a;
            margin-top: 0;
            margin-bottom: 15px;
            font-size: 18px;
        }
        .message-content {
            color: #333;
            white-space: pre-wrap;
            line-height: 1.8;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e8e8e8;
            text-align: center;
            color: #6c757d;
            font-size: 12px;
        }
        .logo-text {
            font-weight: 700;
            letter-spacing: 1px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>📧 Nuevo Mensaje de Contacto</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">CIP <span class="logo-text">CONSULTORÍA & INGENIERÍA</span></p>
        </div>
        
        <div class="info-section">
            <div class="info-row">
                <div class="info-label">👤 Nombre:</div>
                <div class="info-value">{{from_name}}</div>
            </div>
            <div class="info-row">
                <div class="info-label">📧 Email:</div>
                <div class="info-value">{{from_email}}</div>
            </div>
            <div class="info-row">
                <div class="info-label">📞 Teléfono:</div>
                <div class="info-value">{{phone}}</div>
            </div>
            <div class="info-row">
                <div class="info-label">🔧 Servicio:</div>
                <div class="info-value">{{service}}</div>
            </div>
        </div>
        
        <div class="message-section">
            <h3>💬 Mensaje:</h3>
            <div class="message-content">{{message}}</div>
        </div>
        
        <div class="footer">
            <p>Este mensaje fue enviado automáticamente desde el formulario de contacto del sitio web.</p>
            <p style="margin-top: 10px;">
                <strong>CIP Consultoría & Ingeniería</strong><br>
                Av. Pres. Juan Domingo Perón 5764, Gral. San Martín, Buenos Aires
            </p>
        </div>
    </div>
</body>
</html>
```

4. Guarda y copia el **Template ID** (ej: `template_xxxxx`)

### 4. Obtener la Public Key
1. Ve a **Account** → **General**
2. Copia tu **Public Key** (ej: `xxxxxxxxxxxxx`)

### 5. Actualizar el código JavaScript
Abre el archivo `assets/js/script.js` y reemplaza estos valores:

```javascript
// Línea ~30 (en la función de inicialización)
emailjs.init("TU_PUBLIC_KEY_AQUI");

// Líneas ~95-97 (en la función de envío)
const serviceID = "TU_SERVICE_ID_AQUI";
const templateID = "TU_TEMPLATE_ID_AQUI";
const publicKey = "TU_PUBLIC_KEY_AQUI";
```

### 6. Probar el formulario
1. Abre la página en el navegador
2. Completa el formulario de contacto
3. Envía el mensaje
4. Verifica que recibas el email en arepecka.cip@gmail.com

## Notas importantes

- **Límite gratuito**: 200 emails/mes
- **Seguridad**: La Public Key es segura de usar en el frontend
- **Spam**: Los emails pueden ir a spam inicialmente, verifica la carpeta
- **Alternativas**: Si necesitas más emails, considera el plan pago de EmailJS

## Solución de problemas

- **No se envía el email**: Verifica que los IDs estén correctos
- **Error 400**: Revisa que los nombres de las variables en la plantilla coincidan
- **Emails en spam**: Agrega arepecka.cip@gmail.com a contactos

