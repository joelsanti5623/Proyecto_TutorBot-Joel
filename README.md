# TutorBot en n8n con Google Sheets y Telegram

Automatización desarrollada en **n8n** conectada a **Google Sheets** y **Telegram** para gestionar el registro de estudiantes, la solicitud y control de tutorías, la generación de reportes de coordinación (`/reporte`) y el envío de recordatorios automáticos.

## Vista general del flujo
![Flujo TutorBot en n8n](./Captura%20de%20pantalla%202026-11-28%20011857.png)

## Funcionalidades principales
1. **Registro de estudiantes:** recibe mensajes por `Telegram Trigger`, valida/actualiza el estado de registro y persiste la información en la hoja `ESTUDIANTES`.
2. **Gestión de tutorías:** enruta opciones mediante un nodo `Switch` y nodos `Code` para consultar/registrar información en hojas como `TUTORIAS`, `TUTORES`, `DISPONIBILIDAD` y `SESSIONS`, enviando respuestas por Telegram.
3. **Reporte de coordinación (`/reporte`):** calcula el total de tutorías y el desglose por estado (por ejemplo, `Asignada` y `Finalizada`) y lo envía por Telegram.
4. **Recordatorios automáticos:** un `Schedule Trigger` consulta `TUTORIAS` y `ESTUDIANTES`, filtra las tutorías pendientes (`Asignada` / `Confirmada`), arma el mensaje con `Code` y lo envía por Telegram.

## Estructura de Google Sheets (`TutorBot_n8n`)
* **ESTUDIANTES:** `id_estudiante`, `telegram_user`, `nombre`, `correo`, `estado_registro`
* **TUTORIAS:** `id_tutoria`, `id_estudiante`, `id_tutor`, `materia`, `fecha`, `hora`, `estado`, `telegram_user`
* **TUTORES:** `id_tutor`, `nombre`, `especialidad_materias`, `estado`, `telegram_user`
* **DISPONIBILIDAD / SESSIONS:** soporte de agenda y sesiones del flujo

## Cómo importar y ejecutar en n8n
1. Descarga el archivo `TutorBot_n8n.json` de este repositorio.
2. En n8n, crea un nuevo workflow, abre el menú (`...`) y selecciona **Import from File...** eligiendo `TutorBot_n8n.json`.
3. Configura tus credenciales de **Telegram API** y **Google Sheets OAuth2**, y selecciona tu hoja de cálculo en los nodos de Google Sheets.
4. Guarda y activa/publica el workflow para probar los comandos en Telegram y los recordatorios programados.
