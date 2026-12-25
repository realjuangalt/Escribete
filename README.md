# Escríbete

Aplicación web abierta (estática, sin servidor y sin compilación) de escritura reflexiva en español latinoamericano neutro, organizada en tres módulos: **Pasado**, **Presente** y **Futuro**.

**Aviso clean-room:** Escríbete es una reconstrucción independiente bajo licencia MIT diseñada desde cero a partir de investigación académica pública (escritura expresiva, identidad narrativa, modelo de los Cinco Grandes y estudios publicados sobre metas y planes de acción). **No es** ni reproduce los textos, consignas o secuencias del programa comercial Self-Authoring.

## Estructura del programa (11 sesiones)

- **1. Pasado (4 sesiones)**
  1. Las etapas de tu historia
  2. Lo que todavía pesa
  3. Momentos que cambiaron el rumbo
  4. Lo que hoy comprendes
- **2. Presente (3 sesiones)**
  1. Cómo sueles funcionar (cinco miradas cotidianas sobre los Cinco Grandes, sin puntaje ni diagnóstico)
  2. Recursos y puntos de fricción
  3. Tu vida hoy, área por área
- **3. Futuro (4 sesiones)**
  1. Lo que te importa y tu futuro deseado
  2. La realidad de hoy, obstáculos y el rumbo que quieres evitar
  3. Metas concretas
  4. Planes para actuar (planes explícitos «si…, entonces…» y fecha de revisión)
- **Personalidad · BFAS-100 (opcional, 100% local):** cuestionario nativo en español latinoamericano neutro basado en los 100 ítems de dominio público del IPIP para los 10 aspectos de los Cinco Grandes (DeYoung, Quilty & Peterson, 2007), dividido en 10 páginas de 10 ítems con barras visuales y notas de reflexión.
- **Base científica:** referencias verificadas con DOI, créditos al ecosistema abierto, aviso de reconstrucción independiente y recordatorio de cuidado emocional.

## Características

- **Privacidad total:** tus respuestas se guardan únicamente en el navegador (`localStorage`, clave `escribete_v1`). No hay cuentas, telemetría ni servidores.
- **Temporizador opcional:** sesiones de 15 o 20 minutos con inicio, pausa, reinicio y barra de avance discreta.
- **Progreso y conteo de palabras:** avance general, avance por módulo y por sesión, y conteo de palabras en tiempo real.
- **Exportación y respaldo:** descarga tu trabajo completo en `.txt` o `.md`, exporta o importa respaldos en `.json` y borra el progreso local cuando quieras.
- **Personalización sencilla:** el nombre y la configuración principal viven en el objeto `APP_CONFIG` al inicio de `script.js`.

## Aviso de cuidado emocional

Escríbete es una herramienta de escritura y reflexión personal, no psicoterapia, diagnóstico ni atención de crisis. Escribir sobre experiencias difíciles puede activar emociones incómodas de forma temporal. Puedes pausar, saltar cualquier pregunta o detenerte cuando lo necesites.

## Cómo usar en local

1. Descarga o clona este repositorio.
2. Abre `index.html` directamente en cualquier navegador moderno.

## Despliegue en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo, `escribete`).
2. Sube los archivos `index.html`, `styles.css`, `bfas.js`, `script.js`, `README.md` y `LICENSE` en la raíz de la rama `main`.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**, rama `main` y carpeta `/ (root)`, y guarda.
5. En unos minutos el sitio quedará publicado en `https://tu-usuario.github.io/escribete/`.

## Créditos y fuentes abiertas del módulo BFAS-100

- **Modelo de los 10 aspectos:** DeYoung, C. G., Quilty, L. C., & Peterson, J. B. (2007). *Between facets and domains: 10 aspects of the Big Five*. *Journal of Personality and Social Psychology, 93*(5), 880–896. https://doi.org/10.1037/0022-3514.93.5.880
- **Ítems y clave de puntuación en dominio público:** International Personality Item Pool (IPIP; Goldberg, 1999) — https://ipip.ori.org/BFASKeys.htm. La traducción al español incluida en `bfas.js` es una redacción original propia bajo licencia MIT.
- **Alternativa externa abierta en español:** [BigFive Test en español](https://bigfive-test.com/es) ([rubynor/bigfive-web](https://github.com/rubynor/bigfive-web), licencia MIT, IPIP-NEO-120 / 30 facetas).

## Licencia

MIT License. Consulta el archivo `LICENSE`.
