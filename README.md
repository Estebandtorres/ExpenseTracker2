# ExpenseTracker2

Aplicación Web Progresiva (PWA) para el registro, seguimiento y consulta de gastos personales, migrada desde React Native hacia tecnologías web modernas con una experiencia visual y de navegación equivalente a una aplicación móvil instalada.

## ¿Qué hace el proyecto?

* **Resumen financiero en Inicio (`/`):** Calcula dinámicamente el total de gastos registrados y la cantidad de movimientos a partir de los datos de la aplicación, ofreciendo accesos rápidos para cargar un nuevo gasto o revisar el historial.
* **Listado y detalle de gastos (`/expenses` y `/expenses/:id`):** Muestra los movimientos organizados por categoría con rutas dinámicas que soportan recarga de página (*Deep Linking*) y navegación hacia atrás.
* **Modal tipo Bottom Sheet:** Formulario accesible construido con la etiqueta nativa `<dialog>`, `createPortal` y animaciones CSS para registrar nuevos gastos desde cualquier vista.
* **Pantalla de Ajustes (`/settings`):** Permite gestionar preferencias de la aplicación y consultar si se está ejecutando desde el navegador o como app instalada (`standalone`).
* **Instalabilidad multiplataforma:** Configurada con `public/manifest.json`, íconos adaptativos (`any` y `maskable`), metaetiquetas para iOS/Safari y un banner de instalación que captura `beforeinstallprompt` en Chromium o muestra instrucciones manuales en iOS.
* **Funcionamiento Offline:** Incorpora un Service Worker generado con Workbox que pre-cachea los recursos estáticos (*HTML, CSS, JS e íconos*) para permitir abrir y navegar por toda la aplicación sin conexión a Internet.

## Dependencias principales

El proyecto utiliza **React** con **Vite** e incluye las siguientes dependencias:

* **`react` y `react-dom`:** Biblioteca base para la interfaz de usuario y renderizado mediante portales (`createPortal`).
* **`react-router-dom`:** Gestión de rutas SPA (`BrowserRouter`, `Routes`, `NavLink`, `useParams`, `useNavigate`).
* **`vite-plugin-pwa` (dependencia de desarrollo):** Integración con Workbox para generar y registrar automáticamente el Service Worker y gestionar el pre-cacheo offline.

 **Dependecias a instalar y como ejecutar**

npm install  : instalar

npm run dev  : ejecucion

## Informe de calidad (Modo Mobile)
Resultados obtenidos en la auditoría de Lighthouse sobre la versión de producción:

Performance: 99

Accessibility: 95

Best Practices: 96

SEO: 82