# DORKLAB // OSINT

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Categorías](https://img.shields.io/badge/T%C3%B3picos-20-9fef00?style=for-the-badge&labelColor=111927)
![Google Dorks](https://img.shields.io/badge/Dorks_%C3%9Anicos-300-9fef00?style=for-the-badge&labelColor=111927)
![Licencia](https://img.shields.io/badge/Licencia-MIT-5cc8ff?style=for-the-badge&labelColor=111927)

Aplicación web estática de **OSINT pasivo educativo** que centraliza, categoriza y explica **300 Google Dorks únicos** distribuidos en **20 categorías**. Está pensada para estudiantes y principiantes que desean comprender cómo funcionan los operadores avanzados de búsqueda de Google y ejecutar consultas personalizadas desde un solo lugar, sin instalaciones ni servidores externos.

> **Demo (GitHub Pages):** `https://che-0.github.io/dorklab-osint/` *(ajusta el nombre del repositorio al publicarlo)*

---

## Características principales

- **Ejecución 100% local y privada:** Funciona abriendo directamente `index.html` en cualquier navegador moderno (`file://`) o desplegada en GitHub Pages. No requiere backend, dependencias externas ni envía tus objetivos a terceros.
- **Objetivo global dinámico:** Un único campo sustituye y resalta en tiempo real el marcador `{target}` en los 300 dorks y en los ejemplos del glosario, limpiando automáticamente prefijos `http://`, `https://`, rutas y espacios. Incluye accesos rápidos (`ejemplo.com`, `nasa.gov`, `mit.edu`, `gob.mx`).
- **Buscador en tiempo real e insensible a acentos:** Filtra instantáneamente por título, operador, sintaxis o descripción en español, e incluye el atajo de teclado `/` para enfocar la barra de búsqueda.
- **Filtros por categoría con contadores dinámicos:** Muestra cuántas consultas coinciden en cada uno de los 20 tópicos según la búsqueda activa.
- **Acciones directas en cada tarjeta:**
  - **Copiar:** Copia la consulta ya personalizada usando `navigator.clipboard` con respaldo automático (`execCommand`) para entornos locales `file://`, acompañado de confirmación visual y notificación *toast*.
  - **Probar en Google:** Abre `https://www.google.com/search?q=...` en una pestaña nueva segura (`noopener noreferrer`) aplicando `encodeURIComponent`.
- **Guía rápida y glosario interactivo:** Explica en lenguaje claro los operadores esenciales (`site:`, `filetype:`, `intitle:`, `inurl:`, `""`, `-`, `OR`, `intext:`, `( )`, `after: / before:`) con ejemplos actualizados al objetivo activo.
- **Estética *Hack The Box* accesible y responsiva:** Paleta oscura de alto contraste (WCAG AA) basada en `#0b121f`, `#111927`, `#141d2b` y acento verde neón `#9fef00`, tipografía monoespaciada para sintaxis y diseño adaptable a escritorio y móvil sin desbordamiento horizontal.

---

## Catálogo incluido (20 tópicos · 300 dorks)

| # | Categoría OSINT | Dorks | Enfoque principal |
| :-: | :--- | :-: | :--- |
| 01 | Documentos y Ofimática | 15 | PDF, Word, Excel, PowerPoint, CSV, ODT, plantillas y reportes |
| 02 | Subdominios e Infraestructura | 15 | Subdominios, entornos `dev`/`staging`/`qa`, correo, VPN y portales |
| 03 | Directorios Abiertos e Índices | 15 | Listados `index of`, carpetas de subidas, respaldos y descargas |
| 04 | Portales de Acceso y Login | 15 | Páginas de inicio de sesión, paneles, SSO, WordPress y webmail |
| 05 | Configuración y Metadatos Públicos | 15 | `robots.txt`, sitemaps, `.well-known`, JSON, YAML, Docker y manifiestos |
| 06 | Registros (Logs) y Mensajes de Error | 15 | Archivos `.log`, trazas de depuración, errores SQL/PHP y cabeceras |
| 07 | Repositorios de Código y Snippets | 15 | GitHub, GitLab, Gist, Pastebin, npm, PyPI, Docker Hub y Stack Overflow |
| 08 | Almacenamiento en la Nube y Buckets | 15 | S3, GCS, Azure Blob, Google Drive/Docs, Dropbox, Notion y Trello |
| 09 | Redes Sociales y Perfiles Públicos | 15 | LinkedIn, X, Facebook, Instagram, YouTube, Reddit, Medium y Telegram |
| 10 | Correos y Directorios de Contacto | 15 | Correos corporativos, teléfonos, organigramas, sedes y vCards |
| 11 | Tecnologías Web, CMS y Plataformas | 15 | WordPress, Drupal, Jira, Confluence, Jenkins, Grafana, Moodle y más |
| 12 | APIs, Endpoints y Documentación Técnica | 15 | Swagger, OpenAPI, GraphQL, WSDL, Postman, ReDoc y OpenID Connect |
| 13 | Respaldos y Archivos Comprimidos | 15 | `.zip`, `.tar.gz`, `.sql`, `.bak`, `.sqlite`, migraciones y snapshots |
| 14 | Huella Digital, Dominios y Archivo Histórico | 15 | `crt.sh`, Wayback Machine, Shodan, Censys, VirusTotal, urlscan y BGP |
| 15 | Empleo, Vacantes y Stack Tecnológico | 15 | Portales de vacantes, LinkedIn Jobs, Glassdoor, Greenhouse y Workday |
| 16 | Prensa, Finanzas y Datos Corporativos | 15 | Informes anuales, Crunchbase, SEC, OpenCorporates, patentes e ISO |
| 17 | Investigación Académica y Publicaciones | 15 | Google Scholar, ResearchGate, arXiv, IEEE, ORCID, Zenodo y `.edu` |
| 18 | Gobierno, Legal y Transparencia | 15 | Portales `.gov`/`.gob.mx`/`.gob.es`, privacidad, licitaciones, DOF y BOE |
| 19 | Multimedia, Mapas y Recursos Visuales | 15 | SVG, imágenes, video, audio, KML/GPX, webinars, podcasts y catálogos |
| 20 | Seguridad y Divulgación Responsable | 15 | `security.txt`, Bug Bounty, HackerOne, Bugcrowd, CVE, NVD y llaves PGP |

---

## Estructura del proyecto

```text
dorklab-osint/
├── index.html       # Estructura semántica, controles, contenedor del catálogo y glosario
├── styles.css       # Tema oscuro estilo Hack The Box, diseño responsivo y contraste WCAG AA
├── dorks-data.js    # Base de datos modular (glosario + 20 categorías con 300 dorks)
├── app.js           # Lógica de filtrado, saneamiento de objetivo, resaltado seguro y portapapeles
└── README.md        # Documentación del proyecto
```

---

## Uso y despliegue rápido

### 1. Ejecutar en local (sin instalación)

Clona el repositorio y abre `index.html` directamente con doble clic o desde terminal:

```bash
git clone [https://github.com/Che-0/dorklab-osint.git](https://github.com/Che-0/dorklab-osint.git)
cd dorklab-osint
```

No necesita `npm install`, servidores locales ni configuración adicional.

### 2. Publicar en GitHub Pages

1. Sube los archivos a tu repositorio en GitHub.
2. Ve a **Settings** → **Pages**.
3. En **Source**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`.
4. Guarda los cambios; el sitio quedará disponible en pocos minutos.

---

## Cómo ampliar el catálogo

La arquitectura separa los datos en `dorks-data.js` para facilitar futuras mejoras. Para añadir un nuevo dork dentro de cualquier categoría existente, agrega un objeto con el marcador `{target}`:

```js
{
  title: 'Nombre descriptivo del dork',
  query: 'site:{target} filetype:pdf "ejemplo"',
  desc: 'Explicación breve y clara para principiantes.'
}
```

Los contadores totales, filtros por categoría, búsqueda y enlaces a Google se actualizan automáticamente sin modificar `app.js` ni `index.html`.

---

## Aviso ético y legal

Este proyecto tiene fines **estrictamente educativos y académicos** enfocados en **OSINT pasivo** (análisis de información ya indexada públicamente por buscadores).

- No utilices estas consultas para acceder a recursos privados sin permiso ni para vulnerar sistemas de terceros.
- Aplica estas técnicas únicamente en entornos propios, laboratorios escolares o programas con autorización explícita de divulgación responsable.
- El autor no se hace responsable del uso indebido de las consultas listadas.

---

## Autor y licencia

Desarrollado por **Che-0** ([GitHub](https://github.com/Che-0)).  
Distribuido bajo licencia **MIT**. Consulta el archivo `LICENSE` para más detalles.
