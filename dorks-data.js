window.DORKS_CATALOG = {
  glossary: [
    {
      operator: 'site:',
      name: 'Limitar a un dominio o sitio',
      desc: 'Restringe los resultados únicamente a un dominio, subdominio o extensión específica (como .edu o .gov). Nunca lleva espacio después de los dos puntos.',
      example: 'site:{target} filetype:pdf'
    },
    {
      operator: 'filetype:',
      name: 'Buscar por tipo de archivo',
      desc: 'Filtra archivos indexados según su extensión (pdf, docx, xlsx, csv, xml, txt, log, etc.) para localizar documentos públicos concretos.',
      example: 'site:{target} filetype:xlsx'
    },
    {
      operator: 'intitle:',
      name: 'Palabras en el título de la página',
      desc: 'Encuentra páginas cuyo título HTML contiene la palabra o frase indicada. Es muy útil para hallar portales de acceso o listados de directorios.',
      example: 'site:{target} intitle:"index of"'
    },
    {
      operator: 'inurl:',
      name: 'Palabras dentro de la dirección URL',
      desc: 'Localiza páginas cuya ruta web contiene un término concreto, como login, admin, api, docs o backup.',
      example: 'site:{target} inurl:login'
    },
    {
      operator: '""',
      name: 'Búsqueda de frase exacta',
      desc: 'Obliga a Google a mostrar resultados que incluyan exactamente las palabras entre comillas y en el mismo orden.',
      example: 'site:{target} "informe anual"'
    },
    {
      operator: '-',
      name: 'Excluir términos o sitios',
      desc: 'Elimina de los resultados cualquier página que contenga esa palabra o pertenezca a ese dominio. Debe ir pegado al término sin espacio.',
      example: 'site:{target} -site:www.{target}'
    },
    {
      operator: 'OR',
      name: 'Condición alternativa (uno u otro)',
      desc: 'Busca resultados que cumplan al menos una de las opciones indicadas. Siempre debe escribirse en mayúsculas y suele agruparse con paréntesis.',
      example: 'site:{target} (filetype:doc OR filetype:docx)'
    },
    {
      operator: 'intext:',
      name: 'Texto dentro del cuerpo de la página',
      desc: 'Comprueba que una palabra o frase aparezca directamente en el contenido visible del documento o sitio web.',
      example: 'site:{target} intext:"@{target}"'
    },
    {
      operator: '( )',
      name: 'Agrupación lógica de operadores',
      desc: 'Permite combinar varias condiciones OR junto con otros operadores como site: para mantener una consulta ordenada y precisa.',
      example: 'site:{target} (inurl:dev OR inurl:staging)'
    },
    {
      operator: 'after: / before:',
      name: 'Filtro por rango de fechas',
      desc: 'Limita los resultados a páginas publicadas después o antes de una fecha concreta en formato AAAA-MM-DD.',
      example: 'site:{target} filetype:pdf after:2024-01-01'
    }
  ],
  categories: [
    {
      id: 'documentos-ofimatica',
      name: 'Documentos y Ofimática',
      dorks: [
        { title: 'Documentos PDF públicos', query: 'site:{target} filetype:pdf', desc: 'Encuentra todos los archivos PDF indexados dentro del dominio objetivo, como folletos, reportes o formularios.' },
        { title: 'Documentos de Word (DOC/DOCX)', query: 'site:{target} (filetype:doc OR filetype:docx)', desc: 'Localiza documentos de texto de Microsoft Word disponibles públicamente en el sitio.' },
        { title: 'Hojas de cálculo (XLS/XLSX)', query: 'site:{target} (filetype:xls OR filetype:xlsx)', desc: 'Busca hojas de cálculo de Excel indexadas que suelen contener tablas, calendarios o catálogos.' },
        { title: 'Presentaciones (PPT/PPTX)', query: 'site:{target} (filetype:ppt OR filetype:pptx)', desc: 'Muestra diapositivas de PowerPoint publicadas en el dominio, útiles para conocer proyectos o eventos.' },
        { title: 'Tablas de datos en formato CSV', query: 'site:{target} filetype:csv', desc: 'Descubre archivos de valores separados por comas utilizados para compartir datos estructurados.' },
        { title: 'Archivos de texto plano (TXT)', query: 'site:{target} filetype:txt', desc: 'Lista archivos de texto simples indexados, desde notas técnicas hasta avisos públicos.' },
        { title: 'Documentos OpenDocument (ODT/ODS/ODP)', query: 'site:{target} (filetype:odt OR filetype:ods OR filetype:odp)', desc: 'Busca archivos creados con suites libres como LibreOffice u OpenOffice.' },
        { title: 'Documentos en formato RTF', query: 'site:{target} filetype:rtf', desc: 'Identifica archivos de texto enriquecido antiguos o compatibles con múltiples procesadores.' },
        { title: 'PDF con etiquetas de uso interno', query: 'site:{target} filetype:pdf ("confidencial" OR "uso interno" OR "privado")', desc: 'Detecta si existen documentos PDF públicos que incluyan avisos de distribución interna por error.' },
        { title: 'Manuales y guías en PDF', query: 'site:{target} filetype:pdf ("manual" OR "guía" OR "procedimiento")', desc: 'Encuentra documentación operativa, guías de usuario o manuales técnicos publicados en PDF.' },
        { title: 'Hojas de cálculo de presupuesto o inventario', query: 'site:{target} (filetype:xls OR filetype:xlsx) ("presupuesto" OR "inventario" OR "directorio")', desc: 'Filtra archivos de Excel relacionados con presupuestos públicos, inventarios o listados.' },
        { title: 'Plantillas y contratos en Word', query: 'site:{target} filetype:docx ("plantilla" OR "formato" OR "contrato")', desc: 'Busca formatos descargables, modelos de contratos o plantillas oficiales en DOCX.' },
        { title: 'Presentaciones de estrategia o arquitectura', query: 'site:{target} filetype:pptx ("estrategia" OR "roadmap" OR "arquitectura")', desc: 'Ubica diapositivas que describen planes futuros, arquitectura técnica o estrategias institucionales.' },
        { title: 'Documentos PDF publicados recientemente', query: 'site:{target} filetype:pdf after:2024-01-01', desc: 'Muestra solo los PDF indexados a partir de 2024 para enfocarse en información actualizada.' },
        { title: 'Facturas o cotizaciones en PDF', query: 'site:{target} filetype:pdf ("factura" OR "cotización" OR "recibo")', desc: 'Localiza comprobantes, cotizaciones o documentos administrativos que hayan quedado públicos.' }
      ]
    },
    {
      id: 'subdominios-infraestructura',
      name: 'Subdominios e Infraestructura',
      dorks: [
        { title: 'Descubrir subdominios excluyendo www', query: 'site:{target} -site:www.{target}', desc: 'Oculta el sitio principal con www para revelar otros subdominios públicos de la organización.' },
        { title: 'Entornos de desarrollo y staging', query: 'site:{target} (inurl:dev OR inurl:staging OR inurl:stage)', desc: 'Busca subdominios o rutas usadas para desarrollo y pruebas previas a producción.' },
        { title: 'Entornos de pruebas QA y beta', query: 'site:{target} (inurl:test OR inurl:qa OR inurl:beta)', desc: 'Identifica versiones experimentales o entornos de control de calidad indexados.' },
        { title: 'Sitios sandbox y demostraciones', query: 'site:{target} (inurl:sandbox OR inurl:demo OR inurl:preprod)', desc: 'Localiza entornos de demostración o preproducción accesibles desde el buscador.' },
        { title: 'Servidores y portales de correo', query: 'site:{target} (inurl:mail OR inurl:webmail OR inurl:correo)', desc: 'Encuentra subdominios dedicados al servicio de correo electrónico institucional.' },
        { title: 'Accesos VPN y escritorio remoto', query: 'site:{target} (inurl:vpn OR inurl:remote OR inurl:citrix)', desc: 'Muestra portales públicos de acceso remoto empleados por personal autorizado.' },
        { title: 'Intranets, extranets y portales', query: 'site:{target} (inurl:intranet OR inurl:extranet OR inurl:portal)', desc: 'Ubica portales internos o de acceso para clientes y socios.' },
        { title: 'Servidores de contenido estático y CDN', query: 'site:{target} (inurl:cdn OR inurl:static OR inurl:assets)', desc: 'Identifica rutas o subdominios donde se almacenan imágenes, scripts y archivos estáticos.' },
        { title: 'Servidores de archivos y descargas', query: 'site:{target} (inurl:ftp OR inurl:files OR inurl:descargas)', desc: 'Localiza repositorios públicos de descarga y bibliotecas de archivos.' },
        { title: 'Páginas de estado y monitoreo', query: 'site:{target} (inurl:status OR inurl:health OR inurl:monitor)', desc: 'Busca paneles públicos que informan si los servicios del dominio están en línea.' },
        { title: 'Documentación y bases de conocimiento', query: 'site:{target} (inurl:docs OR inurl:wiki OR inurl:kb)', desc: 'Encuentra wikis, centros de ayuda y documentación técnica oficial.' },
        { title: 'Tiendas y comercio electrónico', query: 'site:{target} (inurl:shop OR inurl:store OR inurl:tienda)', desc: 'Identifica secciones o subdominios orientados a ventas en línea.' },
        { title: 'Centros de soporte y mesa de ayuda', query: 'site:{target} (inurl:support OR inurl:soporte OR inurl:helpdesk)', desc: 'Localiza portales de atención técnica y sistemas de tickets.' },
        { title: 'Blogs y secciones de noticias', query: 'site:{target} (inurl:blog OR inurl:news OR inurl:noticias)', desc: 'Agrupa publicaciones, comunicados y artículos informativos del dominio.' },
        { title: 'Versiones móviles y aplicaciones web', query: 'site:{target} (inurl:m. OR inurl:mobile OR inurl:app)', desc: 'Detecta subdominios dedicados a aplicaciones web o versiones optimizadas para celular.' }
      ]
    },
    {
      id: 'directorios-abiertos',
      name: 'Directorios Abiertos e Índices',
      dorks: [
        { title: 'Listado general de directorios abiertos', query: 'site:{target} intitle:"index of"', desc: 'Detecta carpetas del servidor web sin página de inicio que muestran todos sus archivos listados.' },
        { title: 'Directorios con enlace a carpeta superior', query: 'site:{target} intitle:"index of" "parent directory"', desc: 'Refina la búsqueda de índices abiertos confirmando la presencia clásica de Parent Directory.' },
        { title: 'Carpetas abiertas de archivos subidos', query: 'site:{target} intitle:"index of" ("uploads" OR "subidas")', desc: 'Busca directorios listables donde el sitio guarda archivos cargados por usuarios o editores.' },
        { title: 'Carpetas abiertas de respaldos', query: 'site:{target} intitle:"index of" ("backup" OR "backups" OR "respaldo")', desc: 'Comprueba si existen directorios de copias de seguridad expuestos al listado público.' },
        { title: 'Carpetas abiertas de documentos', query: 'site:{target} intitle:"index of" ("documents" OR "documentos" OR "docs")', desc: 'Localiza carpetas navegables que contienen archivos y documentos públicos.' },
        { title: 'Carpetas abiertas de imágenes y multimedia', query: 'site:{target} intitle:"index of" ("images" OR "imagenes" OR "media")', desc: 'Encuentra directorios con galerías de imágenes o recursos gráficos sin protección de índice.' },
        { title: 'Carpetas abiertas de descargas', query: 'site:{target} intitle:"index of" ("downloads" OR "descargas")', desc: 'Muestra repositorios abiertos pensados para distribuir instaladores o archivos.' },
        { title: 'Carpetas abiertas de registros (logs)', query: 'site:{target} intitle:"index of" ("logs" OR "log")', desc: 'Verifica si directorios de archivos de registro quedaron indexados en el buscador.' },
        { title: 'Carpetas abiertas de código y scripts', query: 'site:{target} intitle:"index of" ("scripts" OR "bin" OR "src")', desc: 'Detecta carpetas públicas que exponen scripts auxiliares o código fuente.' },
        { title: 'Carpetas nombradas como privadas', query: 'site:{target} intitle:"index of" ("private" OR "privado" OR "internal")', desc: 'Identifica índices abiertos cuyo nombre sugiere contenido de acceso restringido.' },
        { title: 'Carpetas abiertas de administración', query: 'site:{target} intitle:"index of" ("admin" OR "administracion")', desc: 'Busca directorios administrativos que muestren accidentalmente su lista de archivos.' },
        { title: 'Carpetas temporales expuestas', query: 'site:{target} intitle:"index of" ("tmp" OR "temp" OR "cache")', desc: 'Localiza carpetas temporales o de caché con listado de archivos habilitado.' },
        { title: 'Índices abiertos con documentos ofimáticos', query: 'site:{target} intitle:"index of" (".pdf" OR ".docx" OR ".xlsx")', desc: 'Filtra directorios abiertos que contienen directamente archivos PDF, Word o Excel.' },
        { title: 'Índices abiertos con archivos comprimidos', query: 'site:{target} intitle:"index of" (".zip" OR ".tar.gz" OR ".rar")', desc: 'Detecta carpetas listables que almacenan paquetes comprimidos.' },
        { title: 'Listados de directorio estilo Tomcat/Python', query: 'site:{target} intitle:"directory listing for"', desc: 'Encuentra índices abiertos generados por servidores como Apache Tomcat o servidores HTTP simples.' }
      ]
    },
    {
      id: 'portales-acceso',
      name: 'Portales de Acceso y Login',
      dorks: [
        { title: 'Páginas generales de inicio de sesión', query: 'site:{target} (inurl:login OR inurl:signin OR inurl:acceso)', desc: 'Localiza formularios públicos de inicio de sesión dentro del dominio objetivo.' },
        { title: 'Rutas de administración', query: 'site:{target} (inurl:admin OR inurl:administrator OR inurl:administrador)', desc: 'Identifica posibles paneles de administración indexados por Google.' },
        { title: 'Paneles de control y consolas', query: 'site:{target} (inurl:dashboard OR inurl:panel OR inurl:console)', desc: 'Busca interfaces de gestión, tableros de control o consolas web.' },
        { title: 'Títulos de páginas de acceso', query: 'site:{target} (intitle:"iniciar sesión" OR intitle:"sign in" OR intitle:"log in")', desc: 'Encuentra accesos mediante el título visible de la pestaña del navegador.' },
        { title: 'Portales de autenticación SSO y OAuth', query: 'site:{target} (inurl:auth OR inurl:oauth OR inurl:sso)', desc: 'Descubre servicios de inicio de sesión único o autenticación centralizada.' },
        { title: 'Formularios de registro de cuentas', query: 'site:{target} (inurl:register OR inurl:signup OR inurl:registro)', desc: 'Muestra páginas donde nuevos usuarios pueden crear una cuenta en la plataforma.' },
        { title: 'Páginas de recuperación de contraseña', query: 'site:{target} (inurl:reset OR inurl:forgot OR inurl:recuperar)', desc: 'Ubica flujos de restablecimiento de acceso vinculados a portales de usuarios.' },
        { title: 'Paneles de alojamiento cPanel y Plesk', query: 'site:{target} (inurl:cpanel OR inurl:plesk OR inurl:whm)', desc: 'Detecta paneles administrativos de servidores compartidos o hosting.' },
        { title: 'Accesos de WordPress', query: 'site:{target} (inurl:wp-login.php OR inurl:wp-admin)', desc: 'Comprueba si el sitio expone las rutas estándar de acceso del gestor WordPress.' },
        { title: 'Interfaces de phpMyAdmin', query: 'site:{target} (inurl:phpmyadmin OR intitle:"phpMyAdmin")', desc: 'Identifica si existe un panel web de administración de bases de datos indexado.' },
        { title: 'Accesos de correo web', query: 'site:{target} (inurl:webmail OR intitle:"Roundcube" OR intitle:"Outlook Web")', desc: 'Localiza clientes de correo accesibles desde el navegador.' },
        { title: 'Portales de clientes y miembros', query: 'site:{target} (inurl:member OR inurl:clientes OR inurl:account)', desc: 'Encuentra áreas privadas destinadas a clientes, suscriptores o estudiantes.' },
        { title: 'Portales para empleados y personal', query: 'site:{target} (inurl:staff OR inurl:empleados OR inurl:colaboradores)', desc: 'Busca páginas de acceso orientadas al equipo interno de la organización.' },
        { title: 'Portales de socios y proveedores', query: 'site:{target} (inurl:partner OR inurl:proveedores OR inurl:vendor)', desc: 'Ubica accesos dedicados a empresas aliadas o cadenas de suministro.' },
        { title: 'Páginas de verificación en dos pasos', query: 'site:{target} (inurl:2fa OR inurl:mfa OR inurl:verify)', desc: 'Encuentra rutas relacionadas con autenticación multifactor o validación de identidad.' }
      ]
    },
    {
      id: 'archivos-configuracion',
      name: 'Configuración y Metadatos Públicos',
      dorks: [
        { title: 'Archivo robots.txt', query: 'site:{target} inurl:robots.txt', desc: 'Muestra las reglas para buscadores, que a veces revelan rutas administrativas o secciones ocultas.' },
        { title: 'Mapas del sitio XML (Sitemaps)', query: 'site:{target} (inurl:sitemap.xml OR inurl:sitemap_index.xml)', desc: 'Enumera el índice oficial de URLs públicas que el sitio comparte con los buscadores.' },
        { title: 'Archivos XML indexados', query: 'site:{target} filetype:xml', desc: 'Localiza archivos de configuración, feeds o intercambio de datos en formato XML.' },
        { title: 'Archivos JSON públicos', query: 'site:{target} filetype:json', desc: 'Encuentra archivos JSON con configuraciones, catálogos o respuestas de servicios web.' },
        { title: 'Archivos YAML de configuración', query: 'site:{target} (filetype:yml OR filetype:yaml)', desc: 'Busca archivos YAML usados habitualmente en despliegues, documentación o infraestructura.' },
        { title: 'Archivos INI, CFG y CONF', query: 'site:{target} (filetype:ini OR filetype:cfg OR filetype:conf)', desc: 'Detecta archivos de configuración de aplicaciones o servidores indexados públicamente.' },
        { title: 'Directorio estándar .well-known', query: 'site:{target} inurl:.well-known', desc: 'Explora metadatos estándar del dominio como políticas de seguridad, certificados o OpenID.' },
        { title: 'Manifiestos de dependencias (package/composer)', query: 'site:{target} (inurl:package.json OR inurl:composer.json)', desc: 'Revela librerías y versiones de JavaScript o PHP si estos archivos quedaron accesibles.' },
        { title: 'Configuración de servidores web', query: 'site:{target} (inurl:web.config OR inurl:.htaccess)', desc: 'Comprueba si archivos de reglas de IIS o Apache fueron indexados accidentalmente.' },
        { title: 'Manifiestos de aplicaciones web', query: 'site:{target} (inurl:manifest.json OR inurl:browserconfig.xml)', desc: 'Muestra metadatos de aplicaciones web progresivas (PWA), iconos y rutas iniciales.' },
        { title: 'Políticas de acceso entre dominios', query: 'site:{target} (inurl:crossdomain.xml OR inurl:clientaccesspolicy.xml)', desc: 'Identifica archivos históricos que enumeran dominios de confianza permitidos.' },
        { title: 'Archivos publicitarios ads.txt', query: 'site:{target} (inurl:ads.txt OR inurl:app-ads.txt)', desc: 'Permite conocer socios publicitarios autorizados y posibles relaciones entre dominios.' },
        { title: 'Archivos informativos (humans/readme/license)', query: 'site:{target} (inurl:humans.txt OR inurl:license.txt OR inurl:readme.txt)', desc: 'Aporta pistas sobre los autores del sitio, software instalado y versiones.' },
        { title: 'Archivos de contenedores Docker', query: 'site:{target} (inurl:dockerfile OR inurl:docker-compose)', desc: 'Busca definiciones de contenedores que describen servicios y arquitectura del proyecto.' },
        { title: 'Configuraciones Properties y TOML', query: 'site:{target} (filetype:properties OR filetype:toml)', desc: 'Localiza archivos de parámetros comunes en aplicaciones Java, Python o Rust.' }
      ]
    },
    {
      id: 'registros-errores',
      name: 'Registros (Logs) y Mensajes de Error',
      dorks: [
        { title: 'Archivos de registro (.log)', query: 'site:{target} filetype:log', desc: 'Busca archivos de historial técnico de servidores o aplicaciones disponibles públicamente.' },
        { title: 'Advertencias y errores fatales de PHP', query: 'site:{target} (intext:"Warning:" OR intext:"Fatal error:") "on line"', desc: 'Detecta páginas con errores de PHP visibles que pueden mostrar rutas internas del servidor.' },
        { title: 'Mensajes de error de bases de datos SQL', query: 'site:{target} (intext:"SQL syntax" OR intext:"mysql_fetch" OR intext:"ORA-00933")', desc: 'Identifica mensajes de error de motores SQL expuestos en páginas indexadas.' },
        { title: 'Trazas de depuración (Stack Trace)', query: 'site:{target} (intext:"Stack Trace:" OR intext:"Traceback (most recent call last)")', desc: 'Localiza volcados de errores detallados que revelan frameworks y rutas de archivos.' },
        { title: 'Páginas por defecto de servidores web', query: 'site:{target} (intitle:"Apache2" OR intitle:"Welcome to nginx" OR intitle:"IIS Windows Server")', desc: 'Encuentra servidores recién instalados o subdominios sin configurar.' },
        { title: 'Páginas de diagnóstico phpinfo()', query: 'site:{target} intitle:"phpinfo()" "PHP Version"', desc: 'Verifica si alguna página de prueba de PHP con detalles del servidor quedó abierta.' },
        { title: 'Estado interno de Apache', query: 'site:{target} (inurl:server-status OR intitle:"Apache Status")', desc: 'Comprueba si el módulo público de estado de Apache está indexado.' },
        { title: 'Errores HTTP con firma de Nginx', query: 'site:{target} (intext:"404 Not Found" OR intext:"403 Forbidden" OR intext:"500 Internal Server Error") "nginx"', desc: 'Identifica páginas de error estándar que confirman el uso de Nginx.' },
        { title: 'Excepciones de aplicaciones Java/.NET', query: 'site:{target} (intext:"NullPointerException" OR intext:"IndexOutOfBoundsException" OR intext:"Unhandled Exception")', desc: 'Detecta fallos de ejecución que exponen el lenguaje y librerías usadas en el backend.' },
        { title: 'Rutas de depuración y trazas', query: 'site:{target} (inurl:debug OR inurl:trace OR inurl:error_log)', desc: 'Localiza páginas o archivos de depuración que deberían permanecer desactivados.' },
        { title: 'Errores de JavaScript en logs', query: 'site:{target} (intext:"SyntaxError" OR intext:"ReferenceError" OR intext:"TypeError") filetype:log', desc: 'Busca archivos de registro que documentan fallos de código cliente o Node.js.' },
        { title: 'Páginas de error de frameworks web', query: 'site:{target} intitle:"Error" ("Django" OR "Laravel" OR "Symfony")', desc: 'Revela el framework web utilizado cuando se muestran pantallas de error en modo depuración.' },
        { title: 'Errores de aplicaciones ASP.NET', query: 'site:{target} intext:"Server Error in \'/\' Application"', desc: 'Identifica servidores Microsoft IIS ejecutando aplicaciones ASP.NET con errores detallados.' },
        { title: 'Archivos de registro de acceso y auditoría', query: 'site:{target} (inurl:access.log OR inurl:error.log OR inurl:audit.log)', desc: 'Busca nombres habituales de archivos de registro del servidor web.' },
        { title: 'Rutas de servidor Linux en avisos PHP', query: 'site:{target} (intext:"Deprecated:" OR intext:"Notice:") "in /var/www"', desc: 'Detecta mensajes de aviso que revelan la estructura de directorios en Linux.' }
      ]
    },
    {
      id: 'repositorios-codigo',
      name: 'Repositorios de Código y Snippets',
      dorks: [
        { title: 'Menciones en GitHub', query: 'site:github.com "{target}"', desc: 'Busca repositorios, issues y archivos públicos en GitHub que mencionen el objetivo.' },
        { title: 'Menciones en GitLab', query: 'site:gitlab.com "{target}"', desc: 'Encuentra proyectos y documentación pública alojada en GitLab.' },
        { title: 'Menciones en Bitbucket', query: 'site:bitbucket.org "{target}"', desc: 'Localiza repositorios públicos vinculados al dominio en Bitbucket.' },
        { title: 'Fragmentos en GitHub Gist', query: 'site:gist.github.com "{target}"', desc: 'Descubre notas técnicas, scripts o configuraciones compartidas en Gists públicos.' },
        { title: 'Textos compartidos en Pastebin', query: 'site:pastebin.com "{target}"', desc: 'Busca menciones del objetivo en publicaciones públicas de Pastebin.' },
        { title: 'Demos front-end en CodePen', query: 'site:codepen.io "{target}"', desc: 'Encuentra pruebas de diseño web, estilos o componentes compartidos por desarrolladores.' },
        { title: 'Pruebas de código en JSFiddle', query: 'site:jsfiddle.net "{target}"', desc: 'Identifica fragmentos públicos de JavaScript o integraciones con el sitio objetivo.' },
        { title: 'Proyectos educativos en Replit', query: 'site:replit.com "{target}"', desc: 'Busca proyectos ejecutables o bots que hagan referencia al dominio.' },
        { title: 'Paquetes JavaScript en npm', query: 'site:npmjs.com "{target}"', desc: 'Descubre librerías oficiales o integraciones publicadas en el registro npm.' },
        { title: 'Paquetes Python en PyPI', query: 'site:pypi.org "{target}"', desc: 'Localiza módulos o clientes de Python creados para interactuar con el objetivo.' },
        { title: 'Imágenes públicas en Docker Hub', query: 'site:hub.docker.com "{target}"', desc: 'Encuentra contenedores oficiales o comunitarios asociados a la organización.' },
        { title: 'Preguntas técnicas en Stack Overflow', query: 'site:stackoverflow.com "{target}"', desc: 'Muestra dudas de programadores que mencionan tecnologías o APIs del objetivo.' },
        { title: 'Documentación README en GitHub', query: 'site:github.com "{target}" ("README.md" OR "documentation")', desc: 'Filtra archivos de documentación que explican cómo funciona un proyecto del objetivo.' },
        { title: 'Referencias de API y SDK en GitHub', query: 'site:github.com "{target}" ("api" OR "endpoint" OR "sdk")', desc: 'Ubica código abierto que documenta rutas de API o kits de desarrollo.' },
        { title: 'Proyectos históricos en SourceForge', query: 'site:sourceforge.net "{target}"', desc: 'Busca software heredado o herramientas abiertas vinculadas al objetivo.' }
      ]
    },
    {
      id: 'almacenamiento-nube',
      name: 'Almacenamiento en la Nube y Buckets',
      dorks: [
        { title: 'Buckets públicos de Amazon S3', query: 'site:s3.amazonaws.com "{target}"', desc: 'Busca archivos alojados públicamente en cubetas de Amazon Web Services.' },
        { title: 'Archivos en Google Cloud Storage', query: 'site:storage.googleapis.com "{target}"', desc: 'Localiza recursos o documentos almacenados en Google Cloud.' },
        { title: 'Contenedores de Azure Blob Storage', query: 'site:blob.core.windows.net "{target}"', desc: 'Identifica archivos públicos hospedados en la nube de Microsoft Azure.' },
        { title: 'Carpetas y archivos en Google Drive', query: 'site:drive.google.com "{target}"', desc: 'Encuentra enlaces públicos de Google Drive indexados que mencionan al objetivo.' },
        { title: 'Documentos compartidos en Google Docs', query: 'site:docs.google.com "{target}"', desc: 'Busca documentos, presentaciones y guías compartidas abiertamente en Google Docs.' },
        { title: 'Hojas de cálculo en Google Sheets', query: 'site:docs.google.com/spreadsheets "{target}"', desc: 'Localiza tablas colaborativas públicas relacionadas con el objetivo.' },
        { title: 'Formularios en Google Forms', query: 'site:docs.google.com/forms "{target}"', desc: 'Encuentra encuestas, registros de eventos o formularios públicos en línea.' },
        { title: 'Enlaces compartidos en Dropbox', query: 'site:dropbox.com/s "{target}"', desc: 'Busca archivos públicos compartidos a través de enlaces de Dropbox.' },
        { title: 'Documentos públicos en Box', query: 'site:box.com "{target}"', desc: 'Identifica recursos corporativos compartidos abiertamente en Box.' },
        { title: 'Archivos públicos en OneDrive', query: 'site:onedrive.live.com "{target}"', desc: 'Localiza enlaces indexados a documentos compartidos en Microsoft OneDrive.' },
        { title: 'Espacios públicos en DigitalOcean', query: 'site:digitaloceanspaces.com "{target}"', desc: 'Busca archivos estáticos o respaldos almacenados en DigitalOcean Spaces.' },
        { title: 'Instancias públicas de Firebase', query: 'site:firebaseio.com "{target}"', desc: 'Detecta referencias a bases de datos o proyectos públicos de Google Firebase.' },
        { title: 'Páginas públicas en Notion', query: 'site:notion.site "{target}"', desc: 'Encuentra manuales, vacantes o wikis creadas públicamente en Notion.' },
        { title: 'Tableros públicos en Trello', query: 'site:trello.com "{target}"', desc: 'Localiza tableros de tareas o hojas de ruta abiertas al público en Trello.' },
        { title: 'Bases compartidas en Airtable', query: 'site:airtable.com "{target}"', desc: 'Descubre catálogos o directorios públicos construidos con Airtable.' }
      ]
    },
    {
      id: 'redes-sociales-personas',
      name: 'Redes Sociales y Perfiles Públicos',
      dorks: [
        { title: 'Página oficial de empresa en LinkedIn', query: 'site:linkedin.com/company "{target}"', desc: 'Ubica el perfil corporativo en LinkedIn con tamaño, sector y sedes.' },
        { title: 'Perfiles profesionales en LinkedIn', query: 'site:linkedin.com/in "{target}"', desc: 'Encuentra perfiles públicos de personas que mencionan al objetivo en su trayectoria.' },
        { title: 'Publicaciones en X', query: 'site:x.com "{target}"', desc: 'Busca cuentas oficiales, menciones o comunicados en la plataforma X.' },
        { title: 'Archivo indexado de Twitter', query: 'site:twitter.com "{target}"', desc: 'Recupera menciones y perfiles aún indexados bajo el dominio clásico de Twitter.' },
        { title: 'Páginas y eventos en Facebook', query: 'site:facebook.com "{target}"', desc: 'Localiza páginas oficiales, comunidades o anuncios públicos en Facebook.' },
        { title: 'Perfiles y campañas en Instagram', query: 'site:instagram.com "{target}"', desc: 'Encuentra cuentas oficiales y publicaciones visuales relacionadas con el objetivo.' },
        { title: 'Canales y videos en YouTube', query: 'site:youtube.com "{target}"', desc: 'Busca conferencias, tutoriales, entrevistas o canales oficiales en YouTube.' },
        { title: 'Cuentas y menciones en TikTok', query: 'site:tiktok.com "{target}"', desc: 'Localiza presencia oficial o contenido generado por usuarios en TikTok.' },
        { title: 'Debates y opiniones en Reddit', query: 'site:reddit.com "{target}"', desc: 'Explora conversaciones de la comunidad, reseñas o reportes de usuarios en Reddit.' },
        { title: 'Artículos técnicos en Medium', query: 'site:medium.com "{target}"', desc: 'Encuentra blogs de ingeniería, casos de estudio o comunicados en Medium.' },
        { title: 'Presentaciones en SlideShare', query: 'site:slideshare.net "{target}"', desc: 'Localiza diapositivas de charlas, ponencias y capacitaciones públicas.' },
        { title: 'Tableros visuales en Pinterest', query: 'site:pinterest.com "{target}"', desc: 'Busca infografías, identidad visual y catálogos en Pinterest.' },
        { title: 'Videos corporativos en Vimeo', query: 'site:vimeo.com "{target}"', desc: 'Encuentra videos institucionales o demostraciones de producto en Vimeo.' },
        { title: 'Canales públicos de Telegram', query: 'site:t.me "{target}"', desc: 'Identifica canales informativos o grupos abiertos en Telegram.' },
        { title: 'Preguntas y respuestas en Quora', query: 'site:quora.com "{target}"', desc: 'Consulta experiencias y preguntas frecuentes de usuarios sobre el objetivo.' }
      ]
    },
    {
      id: 'correos-contactos',
      name: 'Correos y Directorios de Contacto',
      dorks: [
        { title: 'Correos corporativos dentro del sitio', query: 'site:{target} intext:"@{target}"', desc: 'Localiza direcciones de correo electrónico publicadas en páginas del propio dominio.' },
        { title: 'Correos del dominio en sitios externos', query: 'intext:"@{target}" -site:{target}', desc: 'Encuentra correos del objetivo mencionados en directorios externos, foros o documentos.' },
        { title: 'Páginas de directorio y contacto', query: 'site:{target} ("directorio" OR "contactos" OR "contacto")', desc: 'Ubica las secciones oficiales de atención, teléfonos y correos de la organización.' },
        { title: 'Números telefónicos y extensiones', query: 'site:{target} ("teléfono" OR "extensión" OR "conmutador")', desc: 'Encuentra listados de extensiones internas y teléfonos de áreas específicas.' },
        { title: 'Correos electrónicos dentro de PDFs', query: 'site:{target} filetype:pdf "@{target}"', desc: 'Busca direcciones de contacto incluidas en comunicados, folletos o reportes PDF.' },
        { title: 'Correos dentro de hojas de cálculo', query: 'site:{target} (filetype:xls OR filetype:xlsx) "@{target}"', desc: 'Detecta directorios o listados con correos electrónicos en archivos Excel.' },
        { title: 'Correos en archivos CSV públicos', query: 'site:{target} filetype:csv "@{target}"', desc: 'Comprueba si existen archivos CSV indexados que contengan direcciones de correo.' },
        { title: 'Páginas de equipo y liderazgo', query: 'site:{target} ("equipo" OR "nuestro equipo" OR "equipo directivo")', desc: 'Identifica organigramas públicos, departamentos y responsables principales.' },
        { title: 'Buzones institucionales comunes', query: 'site:{target} ("prensa@" OR "contacto@" OR "info@" OR "soporte@")', desc: 'Localiza rápidamente los correos oficiales de prensa, soporte o información general.' },
        { title: 'Cargos directivos publicados', query: 'site:{target} ("CEO" OR "CTO" OR "Director" OR "Fundador")', desc: 'Encuentra biografías y comunicados que nombran a los principales directivos.' },
        { title: 'Tarjetas de contacto digitales (vCard)', query: 'site:{target} filetype:vcf', desc: 'Busca archivos de contacto descargables en formato vCard.' },
        { title: 'Personal técnico en LinkedIn', query: 'site:linkedin.com/in ("@{target}" OR "{target}") ("Seguridad" OR "IT" OR "Sistemas")', desc: 'Identifica perfiles públicos de especialistas en tecnología vinculados a la organización.' },
        { title: 'Direcciones físicas y sucursales', query: 'site:{target} ("sede" OR "oficinas" OR "dirección" OR "sucursales")', desc: 'Reúne ubicaciones geográficas, sedes centrales y oficinas regionales.' },
        { title: 'Canales de atención al cliente', query: 'site:{target} ("atención al cliente" OR "mesa de ayuda" OR "whatsapp")', desc: 'Muestra los medios oficiales de soporte y mensajería publicados por la entidad.' },
        { title: 'Menciones de correos en Pastebin', query: 'site:pastebin.com "@{target}"', desc: 'Permite verificar de forma pasiva si direcciones del dominio aparecen en textos públicos.' }
      ]
    },
    {
      id: 'tecnologias-cms',
      name: 'Tecnologías Web, CMS y Plataformas',
      dorks: [
        { title: 'Detección de WordPress', query: 'site:{target} (inurl:wp-content OR inurl:wp-includes)', desc: 'Confirma si el sitio utiliza WordPress y muestra rutas públicas de temas o complementos.' },
        { title: 'Detección de Drupal', query: 'site:{target} (inurl:sites/default/files OR intext:"Powered by Drupal")', desc: 'Identifica sitios construidos con el gestor de contenidos Drupal.' },
        { title: 'Detección de Joomla', query: 'site:{target} (inurl:index.php?option=com_ OR intext:"Joomla!")', desc: 'Reconoce páginas impulsadas por Joomla a través de sus parámetros de URL.' },
        { title: 'Wikis corporativas en Confluence', query: 'site:{target} (inurl:confluence OR intitle:"Confluence")', desc: 'Localiza espacios públicos de documentación basados en Atlassian Confluence.' },
        { title: 'Gestión de proyectos en Jira', query: 'site:{target} (inurl:jira OR intitle:"Jira")', desc: 'Encuentra portales públicos de incidencias o soporte construidos con Jira.' },
        { title: 'Servidores de integración Jenkins', query: 'site:{target} (inurl:jenkins OR intitle:"Dashboard [Jenkins]")', desc: 'Comprueba si existen instancias de automatización Jenkins visibles en buscadores.' },
        { title: 'Tableros de métricas Grafana', query: 'site:{target} (inurl:grafana OR intitle:"Grafana")', desc: 'Identifica paneles públicos de visualización de métricas y telemetría.' },
        { title: 'Paneles de búsqueda Kibana', query: 'site:{target} (inurl:kibana OR intitle:"Kibana")', desc: 'Detecta interfaces de visualización de datos de Elasticsearch/Kibana.' },
        { title: 'Instancias propias de GitLab', query: 'site:{target} (inurl:gitlab OR intitle:"GitLab")', desc: 'Localiza servidores de repositorios GitLab hospedados bajo el dominio objetivo.' },
        { title: 'Plataformas educativas Moodle', query: 'site:{target} (inurl:moodle OR intitle:"Moodle")', desc: 'Encuentra aulas virtuales y campus en línea basados en Moodle.' },
        { title: 'Portales de Microsoft SharePoint', query: 'site:{target} (inurl:sharepoint OR inurl:_layouts)', desc: 'Identifica sitios corporativos que funcionan sobre infraestructura SharePoint.' },
        { title: 'Nubes privadas Nextcloud y OwnCloud', query: 'site:{target} (inurl:nextcloud OR inurl:owncloud)', desc: 'Localiza servidores propios de almacenamiento colaborativo de archivos.' },
        { title: 'Tiendas basadas en Magento', query: 'site:{target} (inurl:magento OR inurl:checkout/cart)', desc: 'Detecta plataformas de comercio electrónico que utilizan Magento.' },
        { title: 'Sistemas de tickets Zendesk/Freshdesk', query: 'site:{target} (inurl:zammad OR inurl:zendesk OR inurl:freshdesk)', desc: 'Muestra herramientas de soporte al cliente integradas al dominio.' },
        { title: 'Analítica y calidad (Matomo/SonarQube)', query: 'site:{target} (inurl:matomo OR inurl:piwik OR inurl:sonarqube)', desc: 'Identifica instancias de analítica web o análisis estático de código.' }
      ]
    },
    {
      id: 'apis-endpoints',
      name: 'APIs, Endpoints y Documentación Técnica',
      dorks: [
        { title: 'Rutas generales de API', query: 'site:{target} (inurl:api OR inurl:/api/)', desc: 'Descubre subdominios o rutas dedicadas a interfaces de programación de aplicaciones.' },
        { title: 'Documentación interactiva Swagger UI', query: 'site:{target} (inurl:swagger OR intitle:"Swagger UI")', desc: 'Localiza consolas públicas que documentan los endpoints de una API REST.' },
        { title: 'Especificaciones OpenAPI (JSON/YAML)', query: 'site:{target} (inurl:openapi.json OR inurl:openapi.yaml OR inurl:swagger.json)', desc: 'Encuentra archivos de definición técnica con parámetros y rutas de la API.' },
        { title: 'Endpoints de GraphQL', query: 'site:{target} (inurl:graphql OR inurl:graphiql)', desc: 'Identifica interfaces GraphQL o exploradores interactivos indexados.' },
        { title: 'Versiones de API (v1, v2, v3)', query: 'site:{target} (inurl:/v1/ OR inurl:/v2/ OR inurl:/v3/)', desc: 'Muestra rutas versionadas que suelen corresponder a servicios REST.' },
        { title: 'Servicios SOAP y archivos WSDL', query: 'site:{target} (inurl:wsdl OR filetype:wsdl)', desc: 'Localiza definiciones de servicios web empresariales basados en SOAP.' },
        { title: 'Rutas REST, RPC y Webhooks', query: 'site:{target} (inurl:rest OR inurl:rpc OR inurl:webhook)', desc: 'Encuentra documentación o endpoints de integración entre sistemas.' },
        { title: 'Portales para desarrolladores', query: 'site:{target} (inurl:developers OR inurl:developer OR inurl:devportal)', desc: 'Ubica centros oficiales con guías, SDKs y ejemplos para programadores.' },
        { title: 'Documentación API con ReDoc', query: 'site:{target} (inurl:redoc OR intitle:"ReDoc")', desc: 'Identifica portales de documentación OpenAPI renderizados con ReDoc.' },
        { title: 'Colecciones públicas en Postman', query: 'site:postman.com "{target}"', desc: 'Busca colecciones de pruebas de API compartidas públicamente en Postman.' },
        { title: 'Especificaciones en SwaggerHub', query: 'site:swaggerhub.com "{target}"', desc: 'Encuentra contratos de API alojados públicamente en SwaggerHub.' },
        { title: 'Configuración OpenID Connect y OAuth2', query: 'site:{target} (inurl:oauth2 OR inurl:.well-known/openid-configuration)', desc: 'Muestra metadatos públicos de identidad y autenticación estándar.' },
        { title: 'Endpoints de métricas y salud', query: 'site:{target} (inurl:metrics OR inurl:actuator OR inurl:healthcheck)', desc: 'Comprueba si rutas de diagnóstico de microservicios quedaron indexadas.' },
        { title: 'Interfaces JSON-RPC y XML-RPC', query: 'site:{target} (inurl:jsonrpc OR inurl:xmlrpc.php)', desc: 'Localiza puntos de llamada remota comunes en CMS y servicios legados.' },
        { title: 'Archivos JSON con definiciones de endpoints', query: 'site:{target} filetype:json ("endpoints" OR "baseUrl" OR "swagger")', desc: 'Filtra archivos JSON que listan direcciones base o rutas de servicios.' }
      ]
    },
    {
      id: 'bases-datos-respaldos',
      name: 'Respaldos y Archivos Comprimidos',
      dorks: [
        { title: 'Archivos comprimidos ZIP, RAR y 7Z', query: 'site:{target} (filetype:zip OR filetype:rar OR filetype:7z)', desc: 'Busca paquetes comprimidos públicos que pueden contener kits, recursos o copias.' },
        { title: 'Paquetes comprimidos de Linux (TAR/GZ)', query: 'site:{target} (filetype:tar OR filetype:gz OR filetype:tgz)', desc: 'Localiza archivos empaquetados habitualmente generados en servidores Unix/Linux.' },
        { title: 'Archivos de bases de datos SQL', query: 'site:{target} filetype:sql', desc: 'Comprueba si existen scripts o volcados SQL indexados públicamente.' },
        { title: 'Archivos con extensiones de copia (.bak/.old)', query: 'site:{target} (filetype:bak OR filetype:old OR filetype:orig)', desc: 'Detecta copias antiguas de archivos que quedaron almacenadas en el servidor.' },
        { title: 'Archivos de bases locales (DB/SQLite/MDB)', query: 'site:{target} (filetype:db OR filetype:sqlite OR filetype:mdb)', desc: 'Identifica bases de datos portables indexadas dentro del dominio.' },
        { title: 'Rutas con palabras de respaldo', query: 'site:{target} (inurl:backup OR inurl:backups OR inurl:respaldos)', desc: 'Busca carpetas o páginas relacionadas con copias de seguridad.' },
        { title: 'Rutas de exportación y volcados', query: 'site:{target} (inurl:dump OR inurl:export OR inurl:archive)', desc: 'Localiza secciones donde se generan exportaciones o archivos históricos.' },
        { title: 'Versiones antiguas del sitio (old/legacy)', query: 'site:{target} (inurl:old OR inurl:legacy OR inurl:viejos)', desc: 'Encuentra páginas heredadas o versiones anteriores que aún siguen en línea.' },
        { title: 'Rutas temporales o copias de prueba', query: 'site:{target} (inurl:copy OR inurl:copia OR inurl:temp)', desc: 'Detecta duplicados de archivos o carpetas temporales olvidadas.' },
        { title: 'Scripts SQL con estructura de tablas', query: 'site:{target} (filetype:sql OR filetype:dump) ("INSERT INTO" OR "CREATE TABLE")', desc: 'Filtra archivos SQL que contienen sentencias de creación o inserción de datos.' },
        { title: 'URLs terminadas en extensiones de backup', query: 'site:{target} (inurl:.bak OR inurl:.old OR inurl:.backup)', desc: 'Busca en la URL archivos renombrados manualmente como respaldo.' },
        { title: 'Compresiones avanzadas BZ2 y XZ', query: 'site:{target} (filetype:bz2 OR filetype:xz)', desc: 'Localiza archivos comprimidos con algoritmos habituales en copias de servidor.' },
        { title: 'Archivos de texto titulados como respaldo', query: 'site:{target} (intitle:"backup" OR intitle:"respaldo") filetype:txt', desc: 'Encuentra notas o registros en texto plano asociados a respaldos.' },
        { title: 'Rutas de instantáneas (snapshots)', query: 'site:{target} (inurl:snapshot OR inurl:snapshots)', desc: 'Identifica capturas o versiones guardadas de proyectos y entornos.' },
        { title: 'Migraciones y esquemas de base de datos', query: 'site:{target} (inurl:migrations OR inurl:schema.sql)', desc: 'Busca archivos técnicos que describen cómo se estructuran las tablas de un proyecto.' }
      ]
    },
    {
      id: 'huella-dominios',
      name: 'Huella Digital, Dominios y Archivo Histórico',
      dorks: [
        { title: 'Certificados SSL/TLS en crt.sh', query: 'site:crt.sh "{target}"', desc: 'Consulta registros públicos de transparencia de certificados que suelen listar subdominios.' },
        { title: 'Historial web en Wayback Machine', query: 'site:web.archive.org "{target}"', desc: 'Explora versiones antiguas del sitio archivadas a lo largo de los años.' },
        { title: 'Referencias pasivas en Shodan', query: 'site:shodan.io "{target}"', desc: 'Encuentra fichas públicas indexadas sobre servicios expuestos en Internet.' },
        { title: 'Referencias de infraestructura en Censys', query: 'site:censys.io "{target}"', desc: 'Busca registros públicos de certificados y hosts en Censys.' },
        { title: 'Reputación y análisis en VirusTotal', query: 'site:virustotal.com "{target}"', desc: 'Consulta reportes públicos de seguridad y reputación del dominio.' },
        { title: 'Escaneos públicos en urlscan.io', query: 'site:urlscan.io "{target}"', desc: 'Muestra capturas, redirecciones y recursos cargados en análisis previos del sitio.' },
        { title: 'Perfil tecnológico en BuiltWith', query: 'site:builtwith.com "{target}"', desc: 'Identifica frameworks, analítica, servidores y herramientas usadas por el sitio.' },
        { title: 'Datos históricos DNS en SecurityTrails', query: 'site:securitytrails.com "{target}"', desc: 'Busca información pública de registros DNS y subdominios indexados.' },
        { title: 'Registros WHOIS en DomainTools', query: 'site:whois.domaintools.com "{target}"', desc: 'Consulta datos de registro, fechas de creación y servidores de nombres.' },
        { title: 'Consultas de propagación en DNSChecker', query: 'site:dnschecker.org "{target}"', desc: 'Ubica fichas públicas de registros DNS asociados al dominio.' },
        { title: 'Tecnologías detectadas en Wappalyzer', query: 'site:wappalyzer.com "{target}"', desc: 'Muestra un resumen de las tecnologías web detectadas pasivamente.' },
        { title: 'Métricas de tráfico en Similarweb', query: 'site:similarweb.com "{target}"', desc: 'Ofrece estimaciones públicas de visitas, países de origen y categoría del sitio.' },
        { title: 'Evaluaciones SSL en Qualys SSL Labs', query: 'site:ssllabs.com "{target}"', desc: 'Busca análisis públicos sobre la configuración de cifrado HTTPS.' },
        { title: 'Indicadores en AlienVault OTX', query: 'site:otx.alienvault.com "{target}"', desc: 'Consulta pulsos de inteligencia abierta que mencionan el dominio.' },
        { title: 'Información de redes y ASN en Hurricane Electric', query: 'site:bgp.he.net "{target}"', desc: 'Ayuda a descubrir bloques de direcciones IP y sistemas autónomos (ASN).' }
      ]
    },
    {
      id: 'empleo-organigrama',
      name: 'Empleo, Vacantes y Stack Tecnológico',
      dorks: [
        { title: 'Sección oficial de empleo y vacantes', query: 'site:{target} (inurl:careers OR inurl:empleos OR inurl:vacantes OR inurl:jobs)', desc: 'Localiza las ofertas laborales publicadas directamente en el sitio del objetivo.' },
        { title: 'Ofertas de trabajo en LinkedIn Jobs', query: 'site:linkedin.com/jobs "{target}"', desc: 'Encuentra vacantes activas que suelen revelar tecnologías internas y áreas en crecimiento.' },
        { title: 'Reseñas y sueldos en Glassdoor', query: 'site:glassdoor.com "{target}"', desc: 'Consulta opiniones públicas, procesos de entrevista y estructura organizacional.' },
        { title: 'Vacantes publicadas en Indeed', query: 'site:indeed.com "{target}"', desc: 'Busca ofertas laborales y ubicaciones donde la organización está contratando.' },
        { title: 'Portales de empleo en Greenhouse', query: 'site:boards.greenhouse.io "{target}"', desc: 'Identifica tableros externos de reclutamiento usados por empresas tecnológicas.' },
        { title: 'Portales de empleo en Lever', query: 'site:jobs.lever.co "{target}"', desc: 'Localiza listados de puestos abiertos alojados en la plataforma Lever.' },
        { title: 'Vacantes corporativas en Workday', query: 'site:myworkdayjobs.com "{target}"', desc: 'Encuentra convocatorias laborales de grandes organizaciones en Workday.' },
        { title: 'Vacantes en BambooHR', query: 'site:bamboohr.com "{target}"', desc: 'Busca ofertas de empleo gestionadas a través de BambooHR.' },
        { title: 'Perfiles de startups en Wellfound', query: 'site:wellfound.com "{target}"', desc: 'Descubre vacantes, tamaño de equipo y rondas de inversión en empresas emergentes.' },
        { title: 'Ofertas laborales en Computrabajo', query: 'site:computrabajo.com "{target}"', desc: 'Localiza vacantes y reseñas de la empresa en Latinoamérica y España.' },
        { title: 'Ofertas laborales en OCCMundial', query: 'site:occ.com.mx "{target}"', desc: 'Busca puestos abiertos y sedes de contratación en México.' },
        { title: 'Vacantes que revelan tecnologías en la nube', query: 'site:{target} ("vacante" OR "buscamos") ("AWS" OR "Azure" OR "Kubernetes" OR "Python")', desc: 'Analiza descripciones de puestos para conocer qué infraestructura y lenguajes usan.' },
        { title: 'Vacantes de ciberseguridad y DevOps', query: 'site:{target} ("requisitos" OR "experiencia") ("ciberseguridad" OR "DevOps" OR "arquitecto")', desc: 'Identifica herramientas de seguridad, monitoreo o automatización mencionadas en ofertas.' },
        { title: 'Programas de becarios y prácticas', query: 'site:{target} (inurl:internships OR inurl:becarios OR inurl:practicas)', desc: 'Encuentra convocatorias para estudiantes y convenios universitarios.' },
        { title: 'Portales de talento en Breezy HR', query: 'site:breezy.hr "{target}"', desc: 'Localiza páginas de reclutamiento alojadas en Breezy HR.' }
      ]
    },
    {
      id: 'prensa-financiero',
      name: 'Prensa, Finanzas y Datos Corporativos',
      dorks: [
        { title: 'Sala de prensa y kit de medios', query: 'site:{target} (inurl:press OR inurl:prensa OR inurl:media-kit)', desc: 'Reúne comunicados oficiales, logotipos y anuncios institucionales.' },
        { title: 'Relación con inversionistas', query: 'site:{target} (inurl:investors OR inurl:inversionistas OR inurl:ir)', desc: 'Ubica reportes trimestrales, gobierno corporativo y presentaciones financieras.' },
        { title: 'Informes anuales en PDF', query: 'site:{target} filetype:pdf ("informe anual" OR "annual report" OR "memoria anual")', desc: 'Localiza memorias anuales que detallan resultados, riesgos y estrategia.' },
        { title: 'Estados financieros públicos', query: 'site:{target} filetype:pdf ("estados financieros" OR "balance general" OR "resultados")', desc: 'Encuentra documentos contables y balances publicados por la entidad.' },
        { title: 'Ficha empresarial en Crunchbase', query: 'site:crunchbase.com "{target}"', desc: 'Consulta fundadores, inversionistas, adquisiciones y financiación pública.' },
        { title: 'Perfil financiero en Bloomberg', query: 'site:bloomberg.com "{target}"', desc: 'Busca noticias económicas y perfiles corporativos en Bloomberg.' },
        { title: 'Cobertura informativa en Reuters', query: 'site:reuters.com "{target}"', desc: 'Localiza noticias internacionales y comunicados verificados en Reuters.' },
        { title: 'Registros bursátiles en la SEC', query: 'site:sec.gov "{target}"', desc: 'Consulta informes oficiales ante la Comisión de Bolsa y Valores de EE. UU.' },
        { title: 'Registros mercantiles en OpenCorporates', query: 'site:opencorporates.com "{target}"', desc: 'Identifica razón social, jurisdicción, directivos y empresas filiales.' },
        { title: 'Datos de mercado en PitchBook', query: 'site:pitchbook.com "{target}"', desc: 'Busca resúmenes públicos de valuación, competidores y financiación.' },
        { title: 'Patentes registradas en Google Patents', query: 'site:patents.google.com "{target}"', desc: 'Descubre invenciones, tecnologías propias e inventores vinculados al objetivo.' },
        { title: 'Comunicados en PR Newswire', query: 'site:prnewswire.com "{target}"', desc: 'Encuentra lanzamientos de productos, alianzas y cambios directivos.' },
        { title: 'Comunicados en Business Wire', query: 'site:businesswire.com "{target}"', desc: 'Recopila anuncios corporativos y reportes de resultados oficiales.' },
        { title: 'Noticias de fusiones y alianzas', query: 'site:{target} ("adquisición" OR "fusión" OR "alianza" OR "partnership")', desc: 'Muestra socios comerciales y empresas adquiridas por la organización.' },
        { title: 'Certificaciones de calidad y seguridad', query: 'site:{target} ("certificación" OR "ISO 27001" OR "SOC 2" OR "ISO 9001")', desc: 'Verifica qué estándares internacionales declara cumplir la entidad.' }
      ]
    },
    {
      id: 'educacion-investigacion',
      name: 'Investigación Académica y Publicaciones',
      dorks: [
        { title: 'Artículos en Google Scholar', query: 'site:scholar.google.com "{target}"', desc: 'Encuentra estudios académicos, citas y artículos científicos que mencionan al objetivo.' },
        { title: 'Investigaciones en ResearchGate', query: 'site:researchgate.net "{target}"', desc: 'Localiza trabajos científicos y perfiles de investigadores asociados.' },
        { title: 'Documentos en Academia.edu', query: 'site:academia.edu "{target}"', desc: 'Busca ensayos, ponencias y artículos compartidos por la comunidad académica.' },
        { title: 'Preprints científicos en arXiv', query: 'site:arxiv.org "{target}"', desc: 'Encuentra investigaciones recientes en computación, física o matemáticas.' },
        { title: 'Publicaciones técnicas en IEEE', query: 'site:ieee.org "{target}"', desc: 'Localiza artículos de ingeniería y estándares vinculados al objetivo.' },
        { title: 'Artículos científicos en ScienceDirect', query: 'site:sciencedirect.com "{target}"', desc: 'Busca menciones en revistas científicas arbitradas de ScienceDirect.' },
        { title: 'Libros y capítulos en Springer', query: 'site:springer.com "{target}"', desc: 'Encuentra libros académicos y artículos publicados por Springer.' },
        { title: 'Perfiles de investigadores en ORCID', query: 'site:orcid.org "{target}"', desc: 'Identifica autores y afiliaciones académicas registradas en ORCID.' },
        { title: 'Literatura científica en Semantic Scholar', query: 'site:semanticscholar.org "{target}"', desc: 'Explora artículos y citas académicas indexadas por Semantic Scholar.' },
        { title: 'PDFs en universidades (.edu)', query: 'site:edu "{target}" filetype:pdf', desc: 'Busca casos de estudio, tesis o apuntes universitarios en formato PDF.' },
        { title: 'PDFs en universidades británicas (.ac.uk)', query: 'site:ac.uk "{target}" filetype:pdf', desc: 'Localiza publicaciones académicas en instituciones del Reino Unido.' },
        { title: 'Tesis e investigaciones dentro del dominio', query: 'site:{target} ("tesis" OR "investigación" OR "paper" OR "publicaciones")', desc: 'Encuentra la producción académica o técnica publicada en el propio sitio.' },
        { title: 'Repositorios y bibliotecas digitales', query: 'site:{target} (inurl:repositorio OR inurl:biblioteca OR inurl:library)', desc: 'Ubica catálogos abiertos de libros, revistas y documentos educativos.' },
        { title: 'Artículos PDF con resumen y bibliografía', query: 'site:{target} filetype:pdf ("resumen" OR "abstract" OR "bibliografía")', desc: 'Filtra documentos con estructura científica o universitaria dentro del dominio.' },
        { title: 'Conjuntos de datos abiertos en Zenodo', query: 'site:zenodo.org "{target}"', desc: 'Descubre datasets, reportes y software científico con identificador DOI.' }
      ]
    },
    {
      id: 'gobierno-legal',
      name: 'Gobierno, Legal y Transparencia',
      dorks: [
        { title: 'Menciones en portales gubernamentales (.gov)', query: 'site:gov "{target}"', desc: 'Encuentra documentos, contratos o comunicados de agencias gubernamentales.' },
        { title: 'Menciones en el Gobierno de México (.gob.mx)', query: 'site:gob.mx "{target}"', desc: 'Localiza registros, padrones o comunicados en portales públicos de México.' },
        { title: 'Menciones en el Gobierno de España (.gob.es)', query: 'site:gob.es "{target}"', desc: 'Busca referencias oficiales en ministerios y organismos de España.' },
        { title: 'Documentos de la Unión Europea (europa.eu)', query: 'site:europa.eu "{target}"', desc: 'Consulta registros normativos, proyectos o reportes europeos.' },
        { title: 'Avisos y políticas de privacidad', query: 'site:{target} (inurl:privacy OR inurl:privacidad OR inurl:aviso-de-privacidad)', desc: 'Revela razón social, domicilio fiscal, tratamiento de datos y correo legal.' },
        { title: 'Términos de servicio y avisos legales', query: 'site:{target} (inurl:terms OR inurl:terminos OR inurl:legal)', desc: 'Muestra la jurisdicción aplicable y la entidad jurídica propietaria del sitio.' },
        { title: 'Políticas de cookies y cumplimiento GDPR', query: 'site:{target} (inurl:cookies OR inurl:gdpr OR inurl:compliance)', desc: 'Detalla proveedores de terceros, analítica y cumplimiento normativo.' },
        { title: 'Portales de transparencia y licitaciones', query: 'site:{target} (inurl:transparencia OR inurl:licitaciones OR inurl:contratos)', desc: 'Localiza información pública obligatoria, adquisiciones y contratos.' },
        { title: 'Bases de licitación y convocatorias en PDF', query: 'site:{target} filetype:pdf ("licitación" OR "convocatoria" OR "adjudicación")', desc: 'Encuentra documentos de compras públicas, proveedores y montos.' },
        { title: 'Reglamentos y códigos de ética en PDF', query: 'site:{target} filetype:pdf ("código de ética" OR "política" OR "reglamento")', desc: 'Reúne normativas internas publicadas por la institución.' },
        { title: 'Identificadores fiscales y razón social', query: 'site:{target} ("RFC" OR "CIF" OR "NIT" OR "razón social")', desc: 'Ayuda a confirmar el nombre legal oficial y el registro fiscal público.' },
        { title: 'Publicaciones en el BOE de España', query: 'site:boe.es "{target}"', desc: 'Busca resoluciones, convenios o menciones en el Boletín Oficial del Estado.' },
        { title: 'Publicaciones en el DOF de México', query: 'site:dof.gob.mx "{target}"', desc: 'Consulta decretos, acuerdos o menciones en el Diario Oficial de la Federación.' },
        { title: 'Casos y registros legales en Justia', query: 'site:justia.com "{target}"', desc: 'Encuentra resoluciones judiciales y marcas públicas indexadas.' },
        { title: 'Avisos de derechos de autor y marcas', query: 'site:{target} ("derechos de autor" OR "propiedad intelectual" OR "marca registrada")', desc: 'Identifica titulares de propiedad intelectual y submarcas relacionadas.' }
      ]
    },
    {
      id: 'multimedia-dispositivos',
      name: 'Multimedia, Mapas y Recursos Visuales',
      dorks: [
        { title: 'Gráficos vectoriales (SVG/EPS)', query: 'site:{target} (filetype:svg OR filetype:eps)', desc: 'Localiza logotipos, iconos y diagramas vectoriales publicados en el sitio.' },
        { title: 'Imágenes indexadas (PNG/JPG/WEBP)', query: 'site:{target} (filetype:png OR filetype:jpg OR filetype:webp)', desc: 'Busca archivos gráficos individuales indexados directamente en el dominio.' },
        { title: 'Archivos de video (MP4/WEBM/MOV)', query: 'site:{target} (filetype:mp4 OR filetype:webm OR filetype:mov)', desc: 'Encuentra videos alojados directamente en los servidores del objetivo.' },
        { title: 'Archivos de audio (MP3/WAV/OGG)', query: 'site:{target} (filetype:mp3 OR filetype:wav OR filetype:ogg)', desc: 'Localiza grabaciones, entrevistas o clips de audio públicos.' },
        { title: 'Mapas geográficos (KML/KMZ/GPX)', query: 'site:{target} (filetype:kml OR filetype:kmz OR filetype:gpx)', desc: 'Descubre archivos de coordenadas, rutas o mapas para Google Earth.' },
        { title: 'Galerías fotográficas del sitio', query: 'site:{target} (inurl:gallery OR inurl:galeria OR inurl:fotos)', desc: 'Reúne álbumes de eventos, instalaciones o productos publicados.' },
        { title: 'Secciones de videos y webinars', query: 'site:{target} (inurl:video OR inurl:videos OR inurl:webinar)', desc: 'Encuentra seminarios grabados y demostraciones técnicas.' },
        { title: 'Podcasts y episodios de audio', query: 'site:{target} (inurl:podcast OR inurl:audio OR inurl:episodio)', desc: 'Localiza programas de audio oficiales con entrevistas a miembros del equipo.' },
        { title: 'Recursos de marca y logotipos', query: 'site:{target} (inurl:logo OR inurl:brand OR inurl:branding)', desc: 'Ubica manuales de identidad visual y paquetes de logotipos oficiales.' },
        { title: 'Infografías y diagramas públicos', query: 'site:{target} (inurl:infografia OR inurl:infographic OR inurl:diagrama)', desc: 'Busca resúmenes visuales que explican procesos, cifras o arquitecturas.' },
        { title: 'Mapas de ubicación e instalaciones', query: 'site:{target} (inurl:mapa OR inurl:map OR inurl:ubicacion)', desc: 'Encuentra planos de campus, mapas de cobertura o sedes.' },
        { title: 'Cámaras públicas o transmisiones en vivo', query: 'site:{target} (inurl:cam OR inurl:webcam OR inurl:live)', desc: 'Identifica transmisiones públicas, webcams institucionales o eventos en directo.' },
        { title: 'Álbumes fotográficos en Flickr', query: 'site:flickr.com "{target}"', desc: 'Busca colecciones públicas de fotografías oficiales o de eventos en Flickr.' },
        { title: 'Pistas y entrevistas en SoundCloud', query: 'site:soundcloud.com "{target}"', desc: 'Encuentra podcasts o grabaciones de audio vinculadas al objetivo.' },
        { title: 'Revistas y catálogos en Issuu', query: 'site:issuu.com "{target}"', desc: 'Localiza catálogos digitales, folletos y publicaciones editoriales.' }
      ]
    },
    {
      id: 'seguridad-divulgacion',
      name: 'Seguridad y Divulgación Responsable',
      dorks: [
        { title: 'Archivo estándar security.txt', query: 'site:{target} inurl:.well-known/security.txt', desc: 'Muestra el contacto oficial para reportar vulnerabilidades de forma ética y responsable.' },
        { title: 'Centros de seguridad y confianza', query: 'site:{target} (inurl:security OR inurl:seguridad OR inurl:trust)', desc: 'Localiza portales donde la organización explica sus prácticas de ciberseguridad.' },
        { title: 'Programas de Bug Bounty y divulgación', query: 'site:{target} ("bug bounty" OR "divulgación responsable" OR "responsible disclosure")', desc: 'Verifica si el dominio cuenta con reglas oficiales para investigadores de seguridad.' },
        { title: 'Menciones en Hall of Fame de seguridad', query: 'site:{target} ("hall of fame" OR "agradecimientos de seguridad" OR "security acknowledgments")', desc: 'Muestra páginas de reconocimiento a investigadores que reportaron fallos.' },
        { title: 'Programas públicos en HackerOne', query: 'site:hackerone.com "{target}"', desc: 'Comprueba si el objetivo mantiene un programa activo de recompensas en HackerOne.' },
        { title: 'Programas públicos en Bugcrowd', query: 'site:bugcrowd.com "{target}"', desc: 'Busca políticas de alcance y recompensas publicadas en Bugcrowd.' },
        { title: 'Programas europeos en Intigriti', query: 'site:intigriti.com "{target}"', desc: 'Localiza programas de pruebas éticas gestionados en Intigriti.' },
        { title: 'Programas en YesWeHack', query: 'site:yeswehack.com "{target}"', desc: 'Verifica presencia de programas de divulgación en YesWeHack.' },
        { title: 'Registros de vulnerabilidades en MITRE CVE', query: 'site:cve.mitre.org "{target}"', desc: 'Consulta vulnerabilidades públicas históricas registradas bajo el estándar CVE.' },
        { title: 'Fichas técnicas en NIST NVD', query: 'site:nvd.nist.gov "{target}"', desc: 'Muestra severidad CVSS y detalles técnicos de vulnerabilidades conocidas.' },
        { title: 'Referencias educativas en Exploit-DB', query: 'site:exploit-db.com "{target}"', desc: 'Consulta avisos históricos públicos asociados a software de la organización.' },
        { title: 'Claves públicas PGP y GPG', query: 'site:{target} ("PGP" OR "GPG" OR "public key" OR "clave pública")', desc: 'Localiza llaves criptográficas publicadas para enviar comunicaciones cifradas.' },
        { title: 'Boletines y avisos de seguridad', query: 'site:{target} (inurl:advisories OR inurl:avisos-seguridad OR inurl:vulnerabilidades)', desc: 'Encuentra comunicados oficiales sobre parches y actualizaciones críticas.' },
        { title: 'Documentos de arquitectura de seguridad', query: 'site:{target} ("whitepaper" OR "arquitectura de seguridad" OR "cifrado")', desc: 'Reúne guías técnicas sobre cómo la entidad protege datos e infraestructura.' },
        { title: 'Referencias públicas en Have I Been Pwned', query: 'site:haveibeenpwned.com "{target}"', desc: 'Verifica de forma pasiva si existen registros históricos públicos de brechas documentadas.' }
      ]
    }
  ]
};