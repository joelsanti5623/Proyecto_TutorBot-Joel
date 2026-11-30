# TutorBot — Automatización en n8n, Google Sheets, Telegram y Web

Solución integral que combina una automatización desarrollada en **n8n** conectada a **Google Sheets** y **Telegram** junto con su **componente/flujo web (`TutorBot_web.json`)** para gestionar el registro de estudiantes, la solicitud y control de tutorías, la generación de reportes de coordinación (`/reporte`) y el envío de recordatorios automáticos.

## Componentes del proyecto
- **Flujo principal en n8n (`TutorBot_n8n (1).json`):** gestiona el estado de conversación, el registro de estudiantes, la asignación de materias/tutores/horarios, los reportes bajo demanda con `/reporte` y los recordatorios programados.
- **Componente / flujo web (`TutorBot_web.json`):** complemento del sistema para integrar y gestionar la experiencia/capa web vinculada a las tutorías.

## Vista general del flujo y la web
![Flujo TutorBot en n8n](./Captura%20de%20pantalla%202026-11-28%20011857.png)

![Vista TutorBot Web](./Captura%20de%20pantalla%202026-11-30%20151936.png)

## Funcionalidades principales
1. **Registro de estudiantes:** recibe mensajes por `Telegram Trigger`, valida y actualiza el estado de registro y persiste la información en la hoja `ESTUDIANTES`.
2. **Gestión de tutorías:** enruta opciones mediante un nodo `Switch` y nodos `Code` para consultar y registrar información en hojas como `TUTORIAS`, `TUTORES`, `DISPONIBILIDAD` y `SESSIONS`, enviando respuestas por Telegram y sincronizando datos con el flujo/capa web.
3. **Reporte de coordinación (`/reporte`):** intercepta el comando `/reporte` sin interferir con el flujo de registro o agenda, calcula el total de tutorías y el desglose por estado (limpiando formatos como `"Cancelada"` / `Asignada` / `Finalizada`) y envía el resumen por Telegram.
4. **Recordatorios automáticos:** un `Schedule Trigger` consulta `TUTORIAS` y `ESTUDIANTES`, filtra las tutorías pendientes (`Asignada` / `Confirmada`), arma el mensaje con `Code` y lo envía por Telegram.
5. **Integración con `TutorBot_web`:** amplía el flujo para operar y conectar con la parte web del proyecto.

## Estructura de Google Sheets (`TutorBot_n8n`)
- **ESTUDIANTES:** `id_estudiante`, `telegram_user`, `nombre`, `correo`, `estado_registro`
- **TUTORIAS:** `id_tutoria`, `id_estudiante`, `id_tutor`, `materia`, `fecha`, `hora`, `estado`, `telegram_user`
- **TUTORES:** `id_tutor`, `nombre`, `especialidad_materias`, `estado`, `telegram_user`
- **DISPONIBILIDAD / SESSIONS:** soporte de agenda, disponibilidad y estado de sesiones del flujo

## Cómo importar y ejecutar en n8n
1. Descarga los archivos `TutorBot_n8n (1).json` y `TutorBot_web.json` de este repositorio.
2. En n8n, crea un nuevo workflow, abre el menú (`...`) y selecciona **Import from File...** eligiendo el archivo `.json` correspondiente.
3. Configura tus credenciales de **Telegram API** y **Google Sheets OAuth2**, y selecciona tu hoja de cálculo en los nodos de Google Sheets.
4. Guarda y activa/publica el workflow para probar los comandos en Telegram (`/solicitar`, `/reporte`) y los recordatorios programados.
