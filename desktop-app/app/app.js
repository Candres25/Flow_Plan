
"use strict";
/* ═════ UTILIDADES ═════ */
function pDate(v){try{if(!v)return new Date();if(v instanceof Date)return new Date(v.getFullYear(),v.getMonth(),v.getDate());
const s=String(v).slice(0,10).split("-");if(s.length===3){const y=+s[0],m=+s[1]-1,d=+s[2];if(!isNaN(y)&&!isNaN(m)&&!isNaN(d))return new Date(y,m,d);}
const f=new Date(v);return isNaN(f)?new Date():new Date(f.getFullYear(),f.getMonth(),f.getDate());}catch(e){return new Date();}}
function fDate(d){try{if(!d)return"";const x=(d instanceof Date)?d:pDate(d);return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");}catch(e){return"";}}
function dBetween(a,b){try{return Math.round((pDate(b)-pDate(a))/864e5);}catch(e){return 0;}}
const today=()=>fDate(new Date());
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const yieldUI=()=>new Promise(r=>setTimeout(r,0));
function downloadBlob(content,mime,filename){const b=new Blob([content],{type:mime});const u=URL.createObjectURL(b),a=document.createElement("a");
a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);}
const MONTHS=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const KB_STATES=["todo","inprogress","review","done"];
const KB_NAMES={todo:"Por Hacer",inprogress:"En Progreso",review:"En Revisión",done:"Completada"};
const KB=[{k:"todo",i:"📋",box:"kTodo",c:"cTodo"},{k:"inprogress",i:"🔄",box:"kProg",c:"cProg"},{k:"review",i:"👀",box:"kRev",c:"cRev"},{k:"done",i:"✅",box:"kDone",c:"cDone"}];
const KEY="projecthub_ultimate_v22";
const clone=o=>JSON.parse(JSON.stringify(o));
const pad=n=>String(n).padStart(3,"0");

/* ═════ IDIOMAS DE LA INTERFAZ ═════ */
const UI_TRANSLATIONS={"en":{"% Ejec.":"% Exec.","+ Editar datos mensuales":"+ Edit monthly data","+ Nueva Actividad":"+ New Activity","+ Nueva OC":"+ New PO","+ Nueva Partida":"+ New Line Item","+ Nuevo Entregable":"+ New Deliverable","+ Nuevo Hito":"+ New Milestone","+ Nuevo Riesgo":"+ New Risk",". 2) En Joplin:":". 2) In Joplin:",". Este valor solo avanza; eliminar riesgos no lo reinicia.":". This value only increases; deleting risks doesn't reset it.",". Las tablas, el índice y las barras de progreso se ven igual en Joplin, GitHub y Obsidian.":". Tables, the index, and progress bars look the same in Joplin, GitHub, and Obsidian.",".md":".md",".svg":".svg","0 alertas":"0 alerts","0 pts":"0 pts","0%":"0%","1) Descarga el archivo":"1) Download the file","; de lo contrario se mostrarán dentro de la aplicación.":"; otherwise, they'll be displayed inside the app.","@placeholder:Buscar riesgo, categoría, responsable…":"@placeholder:Search risk, category, owner…","@placeholder:Título, contenido o etiqueta…":"@placeholder:Title, content, or tag…","@title:Cambiar tema":"@title:Change theme","@title:Contraer menú":"@title:Collapse menu","@title:Descargar la red como SVG vectorial con toda la información":"@title:Download the network as a vector SVG with all information","@title:El consecutivo nunca se reutiliza":"@title:The sequence number is never reused","A4":"A4","Abiertas":"Open","Abiertas y cerradas":"Open and closed","Activar alarmas":"Enable alarms","Actividad":"Activity","Ahorro de batería":"Battery saver","Alta luminosidad":"High brightness","Alternar todos":"Toggle all","Alto 9–14":"High 9–14","Anexo bitácora":"Log attachment","Anexo JSON completo":"Full JSON attachment","Análisis del Valor Ganado (EVM)":"Earned Value Analysis (EVM)","Archivo → Importar → MD - Markdown (archivo)":"File → Import → MD - Markdown (file)","Arrastra las filas para reordenar":"Drag rows to reorder","Arrastra tarjetas entre columnas · doble clic para editar":"Drag cards between columns · double-click to edit","ARS":"ARS","Avance":"Progress","Bajo 1–3":"Low 1–3","Barras horizontales · arrastra para reordenar":"Horizontal bars · drag to reorder","Bloque de código con el estado íntegro para reimportar sin pérdida.":"Code block with the complete state for lossless reimport.","Blueprint nocturno":"Night blueprint","Busca por texto, fechas de escritura/inicio/fin, estado, tipo y etiquetas":"Search by text, writing/start/end dates, status, type, and tags","Buscar":"Search","Cancelar":"Cancel","CAQJ":"CAQJ","Categoría":"Category","Causa raíz / Plan":"Root cause / Plan","Cerradas":"Closed","Cerrar":"Close","CLP":"CLP","Comprometido":"Committed","con el proyecto completo · optimizado para Joplin":"with the full project · optimized for Joplin","Configuración":"Settings","Consecutivo actual:":"Current sequence number:","conserva en cada nodo: código, nombre, ruta crítica, duración, holgura, inicio, fin, responsables, dependencias, etiquetas, nivel, ID y estado Kanban; además de las flechas de dependencia, rótulos de nivel, leyenda y resumen del proyecto. Escalable sin pérdida y editable en Figma, Illustrator o Inkscape.":"preserves for each node: code, name, critical path, duration, slack, start, end, assignees, dependencies, tags, level, ID, and Kanban status; as well as dependency arrows, level labels, legend, and project summary. Scalable without loss and editable in Figma, Illustrator, or Inkscape.","Control":"Control","Control de Cambios":"Change Control","Control de Costos":"Cost Control","COP":"COP","Cronograma":"Schedule","Crítica":"Critical","Crítico 15–25":"Critical 15–25","Curva S · EVM":"S-Curve · EVM","Código":"Code","Cómo llevarlo a Joplin":"How to bring it into Joplin","Dashboard":"Dashboard","Dashboard Ejecutivo":"Executive Dashboard","Datos contractuales · el plazo se calcula desde el EDT":"Contract data · duration is calculated from the WBS","DD/MM/AAAA":"DD/MM/YYYY","Dependencia":"Dependency","Dependencia Fin → Inicio":"Finish-to-Start Dependency","Dependencias":"Dependencies","descarga el diagrama completo en vectorial: cada cuadro conserva código, nombre, duración, holgura, fechas, responsables, etiquetas, dependencias, nivel y estado Kanban.":"download the complete diagram in vector format: each box retains its code, name, duration, float, dates, owners, tags, dependencies, level, and Kanban status.","Descripción":"Description","Desviaciones":"Variances","Diagramas Mermaid":"Mermaid Diagrams","Distribución de carga de trabajo":"Workload distribution","Documentos tradicionales":"Traditional documents","Duración":"Duration","EDT / WBS · CPM":"WBS · CPM","Ejecutado":"Executed","El archivo":"The file","Entregable":"Deliverable","Entregables":"Deliverables","Entregables clave del contrato":"Key contract deliverables","Escrita desde":"Written from","Escrita hasta":"Written until","Estado":"Status","Estado financiero actual":"Current financial status","Estrategia":"Strategy","Etiqueta":"Label","EUR":"EUR","Excel:":"Excel:","Exportación del EDT con la información completa de cada cuadro":"WBS export with complete information for each box","Exportar":"Export","Exportar SVG":"Export SVG","Exposición total (activos)":"Total exposure (assets)","Fase":"Phase","Fecha":"Date","Fecha final desde":"End date from","Fecha final hasta":"End date to","Fecha inicial desde":"Start date from","Fecha inicial hasta":"Start date to","Fecha Plan.":"Planned Date","Fecha Real":"Actual Date","Ficha del Proyecto":"Project Details","Fin":"End","Formato de fecha":"Date format","Front-matter YAML":"Front-matter YAML","Gantt y grafo de la red. Joplin los renderiza de forma nativa.":"Gantt chart and network graph. Joplin renders them natively.","Generando informe…":"Generating report…","Gestión Integral":"Integrated Management","GPL-3.0 (GNU General Public License v3)":"GPL-3.0 (GNU General Public License v3)","Gráficas y tablas anchas":"Wide charts and tables","Guardar":"Save","Guardar cambios":"Save changes","Guardar configuración":"Save settings","Herramientas → Opciones → Markdown → Habilitar diagramas Mermaid":"Tools → Options → Markdown → Enable Mermaid diagrams","Historial de actividad del sistema como apéndice.":"System activity history as an appendix.","Historial de cambios del sistema":"System change history","Hito":"Milestone","Hitos Contractuales":"Contractual Milestones","Holgura":"Slack","Horizontal":"Horizontal","ID":"ID","id, codigo, nombre, padre, responsables, duracion, dependencias, fechaInicioManual, estadoKanban, etiquetas":"id, code, name, parent, assignees, duration, dependencies, manualStartDate, kanbanStatus, tags","Impacto Costo":"Cost Impact","Impacto Tiempo":"Time Impact","Importar":"Import","Incluir sábados, domingos y festivos":"Include Saturdays, Sundays, and holidays","Incluye ficha técnica, equipo y carga por responsable, hitos, Curva S con indicadores EVM, presupuesto y partidas, cronograma, EDT con ruta crítica y red de precedencias, tablero Kanban, matriz y registro de riesgos, órdenes de cambio, entregables, calendario de festivos, alertas y configuración. Tablas GFM, índice navegable y barras de progreso en texto.":"Includes a technical sheet, team and workload by assignee, milestones, an S-curve with EVM indicators, budget and line items, schedule, WBS with critical path and precedence network, Kanban board, risk matrix and log, change orders, deliverables, holiday calendar, alerts, and settings. GFM tables, a navigable index, and text progress bars.","Indicadores EVM":"EVM Indicators","Informe profesional con gráficas vectoriales, equipo del proyecto, hitos, cronograma, ruta crítica, matriz de riesgos, kanban, cambios, entregables y calendario. Texto nítido y páginas numeradas.":"Professional report with vector charts, project team, milestones, schedule, critical path, risk matrix, Kanban, changes, deliverables, and calendar. Crisp text and numbered pages.","Inicio":"Start","Jerarquía padre/hijo · fechas y holgura automáticas":"Parent/child hierarchy · automatic dates and slack","Kanban EDT":"WBS Kanban","Limpiar":"Clear","Limpiar filtros":"Clear filters","Listado Detallado":"Detailed List","Log de Actividad":"Activity Log","Los recordatorios se activan a la hora configurada mientras Flow Plan permanezca abierto. Si el navegador permite notificaciones, usa":"Reminders go off at the configured time while Flow Plan stays open. If your browser supports notifications, use","Líneas de dependencia · fases en línea punteada verde":"Dependency lines · phases shown with a green dotted line","Medio 6–8":"Medium 6–8","Metadatos para Obsidian/Hugo. Déjalo apagado para Joplin.":"Metadata for Obsidian/Hugo. Leave it off for Joplin.","MM/DD/AAAA":"MM/DD/YYYY","Modal":"Modal","Moneda":"Currency","Mostrar hitos en la gráfica":"Show milestones on the chart","MXN":"MXN","Nivel":"Level","Normal":"Normal","Notas":"Notes","Notas y tareas":"Notes and tasks","N° OC":"PO No.","Observaciones":"Comments","Ordenado por ID · causa raíz y plan de mejora":"Sorted by ID · root cause and improvement plan","P × I":"P × I","para gestionar proyectos en tu PC (Chrome / Edge).":"to manage projects on your PC (Chrome / Edge).","Partida":"Line item","PDF":"PDF","PEN":"PEN","Preparando documento":"Preparing document","Presupuesto":"Budget","Presupuesto Total":"Total Budget","Principal":"Main","Probabilidad × Impacto · todos los IDs por posición":"Probability × Impact · all IDs by position","Progreso de partidas":"Line item progress","Progreso general":"Overall progress","Flow Plan":"Flow Plan","Pronósticos":"Forecasts","Proyectos":"Projects","Próximo ID":"Next ID","PV vs EV vs AC acumulado":"Cumulative PV vs EV vs AC","R-001":"R-001","Registro del proyecto con fechas inicial y final, etiquetas y recordatorios":"Project log with start and end dates, tags, and reminders","Responsable":"Owner","Responsable(s)":"Owner(s)","Restablecer todo":"Reset all","Resumen general del proyecto":"Project overview","Riesgo":"Risk","Riesgos":"Risks","Ruta":"Path","Ruta crítica":"Critical path","Saldo":"Balance","Saldo Disponible":"Available balance","Score":"Score","Seleccionar carpeta":"Select folder","Serie de IDs de Riesgos":"Risk ID series","Sistema":"System","Situaciones que requieren atención":"Situations requiring attention","Solo los activos suman exposición":"Only active items contribute to exposure","Tareas":"Tasks","Tema de interfaz":"Interface theme","Tipo":"Type","Todas las etiquetas":"All labels","Tol. 4–5":"Tol. 4–5","Un solo archivo":"Single file","USD":"USD","V1.0.1 · Datos locales seguros":"V1.0.1 · Secure local data","Vertical":"Vertical","y selecciona el documento; también puedes arrastrarlo directamente a la lista de notas. 3) Los diagramas Mermaid se renderizan solos; si tu versión no los muestra, activa":"and select the document; you can also drag it directly into the notes list. 3) Mermaid diagrams render automatically; if your version doesn’t display them, enable","· listas separadas por":"· lists separated by","Índices SPI y CPI · escala adaptativa":"SPI and CPI indices · adaptive scale","Órdenes de cambio e impactos":"Change orders and impacts","ℹ️ La serie de IDs es acumulativa: al eliminar un riesgo su número se retira permanentemente y el siguiente continúa la secuencia.":"ℹ️ The ID sequence is cumulative: when a risk is deleted, its number is permanently retired, and the next one continues the sequence.","☀️ Claro":"☀️ Light","⚙️ Configuración del Sistema":"⚙️ System Settings","⚠️ No hay carpeta seleccionada. Usa":"⚠️ No folder selected. Use","⚠️ Sin holgura":"⚠️ No slack","⚡ Desempeño del Proyecto":"⚡ Project Performance","⚪ Inactivos":"⚪ Inactive","⚫ Negro OLED":"⚫ OLED Black","✅ Completada":"✅ Completed","✨ Nuevo proyecto":"✨ New project","⬇ Descargar SVG":"⬇ Download SVG","⬇ Exportar SVG":"⬇ Export SVG","＋ Nueva nota":"＋ New note","＋ Nueva tarea":"＋ New task","🌙 Oscuro":"🌙 Dark","🎯 Matriz de Riesgos":"🎯 Risk Matrix","🎯 Ruta crítica":"🎯 Critical Path","👀 En Revisión":"👀 In Review","👁 Vista previa":"👁 Preview","👥 Actividades por Responsable":"👥 Activities by Assignee","👥 Equipo del Proyecto":"👥 Project Team","💰 Distribución del Presupuesto":"💰 Budget Breakdown","💾 Guardar como…":"💾 Save as…","📁 Gestión de Proyectos":"📁 Project Management","📂 Carpeta de proyectos":"📂 Projects folder","📂 Importar":"📂 Import","📂 Seleccionar carpeta":"📂 Select folder","📄 Horizontal":"📄 Landscape","📄 Informe PDF del Proyecto":"📄 Project PDF Report","📄 Vertical":"📄 Portrait","📅 Cronograma de Actividades":"📅 Activity Schedule","📅 EDT · Cronograma con Ruta Crítica (CPM)":"📅 WBS · Schedule with Critical Path (CPM)","📅 Festivos (":"📅 Holidays (","📆 Calendario":"📆 Calendar","📈 Curva S del Proyecto":"📈 Project S-Curve","📈 Curva S · Valor Ganado":"📈 S-Curve · Earned Value","📊 Excel":"📊 Excel","📊 Exportar":"📊 Export","📊 Gantt EDT con Ruta Crítica":"📊 WBS Gantt with Critical Path","📊 Resumen de Riesgos":"📊 Risk Summary","📊 Resumen Ejecutivo":"📊 Executive Summary","📋 Copiar al portapapeles":"📋 Copy to clipboard","📋 Información General del Proyecto":"📋 General Project Information","📋 Por Hacer":"📋 To Do","📋 Todas":"📋 All","📌 Tablero Kanban · Actividades EDT":"📌 Kanban Board · WBS Activities","📚 Registro Detallado de Riesgos":"📚 Detailed Risk Register","📚 Todos":"📚 All","📝 Exportar todo el proyecto en Markdown":"📝 Export the entire project in Markdown","📝 Notas y tareas":"📝 Notes and tasks","📥 Descargar Markdown":"📥 Download Markdown","📥 Exportar notas .md":"📥 Export notes .md","📥 Generar PDF":"📥 Generate PDF","📦 Entregables y Documentos":"📦 Deliverables and Documents","🔄 Actualizar":"🔄 Update","🔄 Control de Cambios":"🔄 Change Control","🔄 En Progreso":"🔄 In Progress","🔄 Recalcular":"🔄 Recalculate","🔎 Filtros":"🔎 Filters","🔔 Activar alarmas":"🔔 Enable alarms","🔔 Alertas del Proyecto":"🔔 Project Alerts","🔴 Críticas":"🔴 Critical","🕓 Log de Actividad":"🕓 Activity Log","🕸️ Diagrama de Red":"🕸️ Network Diagram","🕸️ Diagrama de Red · EDT":"🕸️ Network Diagram · WBS","🚩 Hitos Contractuales":"🚩 Contractual Milestones","🟢 Activos":"🟢 Active","🧬 Diagrama de red vectorial (SVG)":"🧬 Vector network diagram (SVG)","🧬 Red · SVG":"🧬 Network · SVG","🧱 Avance por Categoría":"🧱 Progress by Category","🧾 Partidas Presupuestales":"🧾 Budget Line Items","% Avance":"% Progress","0 = fase (suma de hijos)":"0 = phase (sum of children)",": único, no se reutiliza aunque se eliminen otros riesgos.":": unique, not reused even if other risks are deleted.","@placeholder:1.1":"@placeholder:1.1","@placeholder:ej.: Reunión, Compras":"@placeholder:e.g.: Meeting, Shopping","@placeholder:Ej: Día de la Independencia":"@placeholder:Example: Independence Day","@placeholder:Escribe los detalles…":"@placeholder:Write the details…","@placeholder:Escribe o selecciona una etiqueta…":"@placeholder:Type or select a tag…","@placeholder:Título de la nota o tarea":"@placeholder:Note or task title","AC":"AC","Aceptar":"Accept","Acta":"Minutes","acumulados":"accumulated","Alcance":"Scope","Ambiental":"Environmental","Aprobada":"Approved","Aprobado":"Approved","Añadir":"Add","Calidad":"Quality","Cerrar esta nota o tarea":"Close this note or task","Completada":"Completed","Contenido / descripción":"Content / description","Dependencias (Ctrl/Cmd para varias)":"Dependencies (Ctrl/Cmd for multiple)","Descripción del riesgo":"Risk description","Documento":"Document","Duración (días)":"Duration (days)","Día":"Day","días hábiles":"business days","En curso":"In progress","En revisión":"In review","Equipos":"Teams","está activo.":"is active.","Etiquetas (separadas por coma)":"Tags (comma-separated)","EV":"EV","Evitar":"Avoid","Fecha de escritura":"Date written","Fecha de inicio manual":"Manual start date","Fecha final":"End date","Fecha inicial":"Start date","Fecha planeada":"Planned date","Fecha real":"Actual date","Financiero":"Financial","Impacto (1–5)":"Impact (1–5)","Impacto costo":"Cost impact","Impacto tiempo (días)":"Time impact (days)","Informe":"Report","Las etiquetas nuevas quedarán guardadas como sugerencias para el proyecto.":"New labels will be saved as suggestions for the project.","Legal":"Legal","Los responsables usados quedan guardados como sugerencias para el proyecto.":"Assignees used will be saved as suggestions for the project.","Mes":"Month","Mitigar":"Mitigate","Nivel calculado":"Calculated level","Nombre":"Name","Nota":"Note","Obra":"Work","Opcional; se activará mientras Flow Plan esté abierto.":"Optional; it will be enabled while Flow Plan is open.","Padre (jerarquía)":"Parent (hierarchy)","Pendiente":"Pending","Plano":"Plan","por mes.":"per month.","Probabilidad (1–5)":"Probability (1–5)","PV":"PV","R-006":"R-006","Rechazada":"Rejected","Rechazado":"Rejected","Responsables (coma)":"Assignees (comma-separated)","RRHH":"HR","Se repiten cada año (MM/DD). Se excluyen cuando el modo":"Repeat every year (MM/DD). Excluded when the mode","Seguridad":"Security","Sin etiquetas seleccionadas":"No tags selected","Solo aplica si no tiene dependencias":"Only applies if it has no dependencies","Suministros":"Supplies","Tarea":"Task","Tiempo":"Time","Transferir":"Transfer","Técnico":"Technician","Título":"Title","Valores":"Values","— Raíz —":"— Root —","➕ Agregar":"➕ Add","➕ Agregar mes":"➕ Add month","🇨🇴 Festivos Colombia":"🇨🇴 Colombia Holidays","🏷️ Etiquetas Kanban":"🏷️ Kanban Labels","📂 Cargar Excel":"📂 Upload Excel","📅 Días Festivos":"📅 Holidays","📅 Nueva Actividad":"📅 New Activity","📈 Datos mensuales · Curva S":"📈 Monthly Data · S-Curve","📊 Descargar Excel":"📊 Download Excel","📋 Plan de mejora":"📋 Improvement Plan","📦 Nuevo Entregable":"📦 New Deliverable","🔄 Nueva Orden de Cambio":"🔄 New Change Order","🔍 Causa raíz":"🔍 Root Cause","🔔 Recordatorio":"🔔 Reminder","🔢 Consecutivo":"🔢 Sequence Number","🗂️ Nueva Actividad EDT":"🗂️ New WBS Activity","🗑 Limpiar todos":"🗑 Clear All","🚩 Nuevo Hito":"🚩 New Milestone","🛡️ Nuevo Riesgo":"🛡️ New Risk","🧾 Nueva Partida":"🧾 New Line Item","17 festivos de Colombia cargados":"17 Colombian holidays loaded","Actividad EDT guardada":"WBS activity saved","Actividad guardada":"Activity saved","Archivo vacío":"Empty file","Carpeta \"":"Folder \"","Configuración guardada":"Settings saved","Curva S exportada":"S-curve exported","Curva S guardada":"S-curve saved","Datos guardados":"Data saved","Datos restablecidos":"Data reset","Descripción requerida":"Description required","EDT exportado":"WBS exported","EDT recalculado ·":"WBS recalculated ·","El título es obligatorio":"Title is required","Entregable guardado":"Deliverable saved","Error al guardar":"Error saving","Error:":"Error:","Ese festivo ya existe":"That holiday already exists","Este navegador no admite notificaciones; se usarán avisos dentro de Flow Plan":"This browser doesn't support notifications; in-app alerts in Flow Plan will be used instead","Excel exportado en formato compatible (.xls)":"Excel exported in compatible format (.xls)","Excel generado ·":"Excel generated ·","Festivo agregado":"Holiday added","Ficha guardada":"Record saved","Guardado \"":"Saved \"","Hito guardado":"Milestone saved","jsPDF no se cargó. Revisa tu conexión.":"jsPDF didn't load. Check your connection.","La fecha inicial no puede ser posterior a la fecha final":"The start date cannot be after the end date","Markdown copiado al portapapeles":"Markdown copied to clipboard","Markdown descargado · listo para Joplin":"Markdown downloaded · ready for Joplin","Movida a":"Moved to","No hay actividades EDT con duración para generar la red":"There are no WBS activities with durations to generate the network","No hay datos para exportar":"There is no data to export","No se pudieron preparar los datos:":"Could not prepare the data:","No se pudo copiar:":"Could not copy:","No se pudo exportar el Excel:":"Could not export the Excel file:","No se pudo exportar:":"Could not export:","No se pudo generar el Markdown:":"Could not generate the Markdown:","No se pudo generar el PDF:":"Could not generate the PDF:","No se pudo generar el SVG:":"Could not generate the SVG:","No se pudo generar la vista previa:":"Could not generate the preview:","No se pudo solicitar permiso; se usarán avisos dentro de Flow Plan":"Could not request permission; notifications within Flow Plan will be used","Nombre del archivo (sin extensión):":"File name (without extension):","Nombre inválido":"Invalid name","Nombre requerido":"Name required","Nota o tarea guardada":"Note or task saved","Notas y tareas exportadas a Markdown":"Notes and tasks exported to Markdown","Orden actualizado":"Order updated","Orden guardada":"Order saved","Partida guardada":"Game saved","PDF parcial descargado":"Partial PDF downloaded","Permiso denegado":"Permission denied","Proyecto \"":"Project \"","Proyecto eliminado":"Project deleted","Proyecto exportado":"Project exported","Proyecto importado · EDT actualizado":"Project imported · EDT updated","Proyecto nuevo creado":"New project created","Riesgo actualizado":"Risk updated","Riesgo eliminado · serie preservada":"Risk deleted · series preserved","Riesgo R-":"Risk R-","Riesgos exportados":"Risks exported","Se importarán":"Will be imported","Selecciona una carpeta primero":"Select a folder first","Sin actividades válidas":"No valid activities","Sin datos válidos":"No valid data","SVG descargado ·":"SVG downloaded ·","Tema:":"Theme:","Usa Chrome o Edge de escritorio":"Use desktop Chrome or Edge","XLSX no disponible":"XLSX unavailable","¿Crear un proyecto nuevo desde la plantilla?":"Create a new project from the template?","¿Eliminar \"":"Delete \"","¿Eliminar actividad EDT?":"Delete WBS activity?","¿Eliminar actividad?":"Delete activity?","¿Eliminar el riesgo R-":"Delete risk R-","¿Eliminar entregable?":"Delete deliverable?","¿Eliminar hito?":"Delete milestone?","¿Eliminar miembro?":"Delete member?","¿Eliminar orden de cambio?":"Delete change order?","¿Eliminar partida?":"Delete line item?","¿Eliminar todos los festivos?":"Delete all holidays?","¿Limpiar el log?":"Clear the log?","¿Restablecer TODOS los datos a la plantilla inicial?":"Reset ALL data to the initial template?","% Avance Físico":"Physical Progress %","A tiempo":"On time","Activo":"Active","CPI · Costo":"CPI · Cost","CRÍTICA":"CRITICAL","Cumplido":"Met","EAC · Pronóstico":"EAC · Forecast","En ejecución":"In progress","Excede presupuesto":"Over budget","Fecha fin":"End date","Fecha inicio":"Start date","Nombre del proyecto":"Project name","N° Contrato":"Contract No.","Objeto del contrato":"Contract scope","País":"Country","Planificación":"Planning","Se recalcula con el CPM del EDT":"Recalculated using the WBS CPM","Sin actividad registrada":"No activity recorded","SPI · Cronograma":"SPI · Schedule","Suspendido":"Suspended","Terminado":"Completed","Cliente":"Client","Ciudad":"City","Contratista":"Contractor","Director":"Director","Email":"Email","Interventor":"Inspector","Teléfono":"Phone","Ubicación":"Location","Plazo (días) · auto EDT":"Duration (days) · auto WBS","Agrega una nota o tarea para comenzar.":"Add a note or task to get started.","Todavía no hay notas ni tareas":"No notes or tasks yet","Idioma de la aplicación":"Application language","Español":"Spanish","Inglés":"English","Portugués":"Portuguese","⚠ Retrasado":"⚠ Delayed","⚠ Sobrecosto":"⚠ Over budget","Duración contractual":"Contract duration","Duración EDT (CPM)":"WBS duration (CPM)","Actividades EDT":"WBS activities","Miembros del equipo":"Team members","Tiempo transcurrido":"Elapsed time","Tiempo restante":"Time remaining","Avance físico":"Physical progress","Período":"Period","Por hacer":"To do","En progreso":"In progress","Completadas":"Completed","Críticas":"Critical","Críticos":"Critical","Altos":"High","Medios":"Medium","Bajos":"Low","Total registrados":"Total registered","Activos":"Active","Inactivos":"Inactive","IDs retirados":"Retired IDs","Alto":"High","Causa raíz":"Root cause","Plan de mejora":"Improvement plan","Fases / Actividades":"Phases / Activities","Actividades críticas":"Critical activities","Duración (Hábiles)":"Duration (working days)","Inicio → Fin":"Start → End","Tamaño":"Size","+ Agregar miembro":"+ Add member","Enero":"January","Febrero":"February","Marzo":"March","Abril":"April","Mayo":"May","Junio":"June","Julio":"July","Agosto":"August","Septiembre":"September","Octubre":"October","Noviembre":"November","Diciembre":"December","Flow Plan V1.0.1 · Gestión Integral de Proyectos":"Flow Plan V1.0.1 · Integrated Project Management","👥 Responsables del proyecto":"👥 Project assignees","Personas que se pueden asignar a las actividades de la EDT / WBS":"People who can be assigned to WBS activities","registrados":"registered","Rol / cargo":"Role / position","@placeholder:Nombre del responsable":"@placeholder:Assignee name","@placeholder:Ej.: Residente de obra (opcional)":"@placeholder:E.g.: Site engineer (optional)","＋ Agregar":"＋ Add","Traer del equipo del proyecto":"Import from the project team","Sin responsables registrados":"No assignees registered","Los cambios se guardan al instante. Si cambias un nombre, se actualiza en todas las actividades de la EDT; si eliminas un responsable, se quita de las actividades donde estaba asignado.":"Changes are saved instantly. Renaming someone updates every WBS activity; deleting someone removes them from the activities they were assigned to.","Responsables":"Assignees","La lista de responsables se administra en Configuración → Responsables del proyecto.":"The list of assignees is managed in Settings → Project assignees.","Aún no hay responsables registrados.":"No assignees registered yet.","Agrégalos en Configuración":"Add them in Settings","para poder asignarlos.":"to assign them.","✏️ Editar responsable":"✏️ Edit assignee","Si cambias el nombre, se actualiza en todas las actividades de la EDT donde aparece.":"If you change the name, it is updated in every WBS activity where it appears.","Escribe el nombre del responsable":"Enter the assignee's name","Ese responsable ya está registrado":"That assignee is already registered","Responsable agregado":"Assignee added","Responsable actualizado":"Assignee updated","Responsable eliminado":"Assignee deleted","No hay personas nuevas en el equipo del proyecto":"There are no new people in the project team","Responsables agregados desde el equipo:":"Assignees added from the team:","Negrita":"Bold","☑ Casilla":"☑ Checkbox","Haz clic en una casilla para marcarla":"Click a checkbox to tick it","@title:Negrita (Ctrl+B)":"@title:Bold (Ctrl+B)","@title:Convertir la línea en casilla de verificación":"@title:Turn the line into a checkbox"},"pt":{"% Ejec.":"% Exec.","+ Editar datos mensuales":"+ Editar dados mensais","+ Nueva Actividad":"+ Nova atividade","+ Nueva OC":"+ Nova OC","+ Nueva Partida":"+ Nova rubrica","+ Nuevo Entregable":"+ Novo entregável","+ Nuevo Hito":"+ Novo marco","+ Nuevo Riesgo":"+ Novo risco",". 2) En Joplin:":". 2) No Joplin:",". Este valor solo avanza; eliminar riesgos no lo reinicia.":". Este valor só aumenta; excluir riscos não o redefine.",". Las tablas, el índice y las barras de progreso se ven igual en Joplin, GitHub y Obsidian.":". As tabelas, o índice e as barras de progresso têm a mesma aparência no Joplin, GitHub e Obsidian.",".md":".md",".svg":".svg","0 alertas":"0 alertas","0 pts":"0 pts","0%":"0%","1) Descarga el archivo":"1) Baixe o arquivo","; de lo contrario se mostrarán dentro de la aplicación.":"; caso contrário, serão exibidos dentro do aplicativo.","@placeholder:Buscar riesgo, categoría, responsable…":"@placeholder:Buscar risco, categoria, responsável…","@placeholder:Título, contenido o etiqueta…":"@placeholder:Título, conteúdo ou etiqueta…","@title:Cambiar tema":"@title:Alterar tema","@title:Contraer menú":"@title:Recolher menu","@title:Descargar la red como SVG vectorial con toda la información":"@title:Baixar a rede como SVG vetorial com todas as informações","@title:El consecutivo nunca se reutiliza":"@title:O número sequencial nunca é reutilizado","A4":"A4","Abiertas":"Abertas","Abiertas y cerradas":"Abertas e fechadas","Activar alarmas":"Ativar alarmes","Actividad":"Atividade","Ahorro de batería":"Economia de bateria","Alta luminosidad":"Alto brilho","Alternar todos":"Alternar todos","Alto 9–14":"Alto 9–14","Anexo bitácora":"Anexo de registro","Anexo JSON completo":"Anexo JSON completo","Análisis del Valor Ganado (EVM)":"Análise do Valor Agregado (EVM)","Archivo → Importar → MD - Markdown (archivo)":"Arquivo → Importar → MD - Markdown (arquivo)","Arrastra las filas para reordenar":"Arraste as linhas para reordenar","Arrastra tarjetas entre columnas · doble clic para editar":"Arraste os cartões entre as colunas · clique duas vezes para editar","ARS":"ARS","Avance":"Avanço","Bajo 1–3":"Baixo 1–3","Barras horizontales · arrastra para reordenar":"Barras horizontais · arraste para reordenar","Bloque de código con el estado íntegro para reimportar sin pérdida.":"Bloco de código com o estado completo para reimportar sem perdas.","Blueprint nocturno":"Blueprint noturno","Busca por texto, fechas de escritura/inicio/fin, estado, tipo y etiquetas":"Busque por texto, datas de escrita/início/fim, status, tipo e etiquetas","Buscar":"Buscar","Cancelar":"Cancelar","CAQJ":"CAQJ","Categoría":"Categoria","Causa raíz / Plan":"Causa raiz / Plano","Cerradas":"Fechadas","Cerrar":"Fechar","CLP":"CLP","Comprometido":"Comprometido","con el proyecto completo · optimizado para Joplin":"com o projeto completo · otimizado para Joplin","Configuración":"Configurações","Consecutivo actual:":"Número sequencial atual:","conserva en cada nodo: código, nombre, ruta crítica, duración, holgura, inicio, fin, responsables, dependencias, etiquetas, nivel, ID y estado Kanban; además de las flechas de dependencia, rótulos de nivel, leyenda y resumen del proyecto. Escalable sin pérdida y editable en Figma, Illustrator o Inkscape.":"preserva em cada nó: código, nome, caminho crítico, duração, folga, início, fim, responsáveis, dependências, etiquetas, nível, ID e status Kanban; além das setas de dependência, rótulos de nível, legenda e resumo do projeto. Escalável sem perdas e editável no Figma, Illustrator ou Inkscape.","Control":"Controle","Control de Cambios":"Controle de Mudanças","Control de Costos":"Controle de Custos","COP":"COP","Cronograma":"Cronograma","Crítica":"Crítica","Crítico 15–25":"Crítico 15–25","Curva S · EVM":"Curva S · EVM","Código":"Código","Cómo llevarlo a Joplin":"Como levar para o Joplin","Dashboard":"Dashboard","Dashboard Ejecutivo":"Dashboard Executivo","Datos contractuales · el plazo se calcula desde el EDT":"Dados contratuais · o prazo é calculado a partir da EAP","DD/MM/AAAA":"DD/MM/AAAA","Dependencia":"Dependência","Dependencia Fin → Inicio":"Dependência Término → Início","Dependencias":"Dependências","descarga el diagrama completo en vectorial: cada cuadro conserva código, nombre, duración, holgura, fechas, responsables, etiquetas, dependencias, nivel y estado Kanban.":"baixe o diagrama completo em formato vetorial: cada caixa mantém código, nome, duração, folga, datas, responsáveis, etiquetas, dependências, nível e status Kanban.","Descripción":"Descrição","Desviaciones":"Desvios","Diagramas Mermaid":"Diagramas Mermaid","Distribución de carga de trabajo":"Distribuição da carga de trabalho","Documentos tradicionales":"Documentos tradicionais","Duración":"Duração","EDT / WBS · CPM":"EDT / WBS · CPM","Ejecutado":"Executado","El archivo":"O arquivo","Entregable":"Entregável","Entregables":"Entregáveis","Entregables clave del contrato":"Entregáveis-chave do contrato","Escrita desde":"Escrita desde","Escrita hasta":"Escrita até","Estado":"Status","Estado financiero actual":"Situação financeira atual","Estrategia":"Estratégia","Etiqueta":"Rótulo","EUR":"EUR","Excel:":"Excel:","Exportación del EDT con la información completa de cada cuadro":"Exportação da EDT com informações completas de cada quadro","Exportar":"Exportar","Exportar SVG":"Exportar SVG","Exposición total (activos)":"Exposição total (ativos)","Fase":"Fase","Fecha":"Data","Fecha final desde":"Data final a partir de","Fecha final hasta":"Data final até","Fecha inicial desde":"Data inicial a partir de","Fecha inicial hasta":"Data inicial até","Fecha Plan.":"Data planejada","Fecha Real":"Data real","Ficha del Proyecto":"Detalhes do projeto","Fin":"Fim","Formato de fecha":"Formato de data","Front-matter YAML":"Front-matter YAML","Gantt y grafo de la red. Joplin los renderiza de forma nativa.":"Gráfico de Gantt e grafo de rede. O Joplin os renderiza nativamente.","Generando informe…":"Gerando relatório…","Gestión Integral":"Gestão Integrada","GPL-3.0 (GNU General Public License v3)":"GPL-3.0 (GNU General Public License v3)","Gráficas y tablas anchas":"Gráficos e tabelas largos","Guardar":"Salvar","Guardar cambios":"Salvar alterações","Guardar configuración":"Salvar configurações","Herramientas → Opciones → Markdown → Habilitar diagramas Mermaid":"Ferramentas → Opções → Markdown → Habilitar diagramas Mermaid","Historial de actividad del sistema como apéndice.":"Histórico de atividades do sistema como apêndice.","Historial de cambios del sistema":"Histórico de alterações do sistema","Hito":"Marco","Hitos Contractuales":"Marcos contratuais","Holgura":"Folga","Horizontal":"Horizontal","ID":"ID","id, codigo, nombre, padre, responsables, duracion, dependencias, fechaInicioManual, estadoKanban, etiquetas":"id, codigo, nome, pai, responsáveis, duração, dependências, dataInicioManual, estadoKanban, etiquetas","Impacto Costo":"Impacto no custo","Impacto Tiempo":"Impacto no prazo","Importar":"Importar","Incluir sábados, domingos y festivos":"Incluir sábados, domingos e feriados","Incluye ficha técnica, equipo y carga por responsable, hitos, Curva S con indicadores EVM, presupuesto y partidas, cronograma, EDT con ruta crítica y red de precedencias, tablero Kanban, matriz y registro de riesgos, órdenes de cambio, entregables, calendario de festivos, alertas y configuración. Tablas GFM, índice navegable y barras de progreso en texto.":"Inclui ficha técnica, equipe e carga de trabalho por responsável, marcos, Curva S com indicadores EVM, orçamento e itens, cronograma, EDT com caminho crítico e rede de precedências, quadro Kanban, matriz e registro de riscos, solicitações de mudança, entregáveis, calendário de feriados, alertas e configurações. Tabelas GFM, índice navegável e barras de progresso em texto.","Indicadores EVM":"Indicadores EVM","Informe profesional con gráficas vectoriales, equipo del proyecto, hitos, cronograma, ruta crítica, matriz de riesgos, kanban, cambios, entregables y calendario. Texto nítido y páginas numeradas.":"Relatório profissional com gráficos vetoriais, equipe do projeto, marcos, cronograma, caminho crítico, matriz de riscos, Kanban, alterações, entregáveis e calendário. Texto nítido e páginas numeradas.","Inicio":"Início","Jerarquía padre/hijo · fechas y holgura automáticas":"Hierarquia pai/filho · datas e folga automáticas","Kanban EDT":"Kanban EDT","Limpiar":"Limpar","Limpiar filtros":"Limpar filtros","Listado Detallado":"Lista detalhada","Log de Actividad":"Registro de atividades","Los recordatorios se activan a la hora configurada mientras Flow Plan permanezca abierto. Si el navegador permite notificaciones, usa":"Os lembretes são acionados no horário configurado enquanto o Flow Plan permanecer aberto. Se o navegador permitir notificações, use","Líneas de dependencia · fases en línea punteada verde":"Linhas de dependência · fases indicadas por uma linha pontilhada verde","Medio 6–8":"Médio 6–8","Metadatos para Obsidian/Hugo. Déjalo apagado para Joplin.":"Metadados para Obsidian/Hugo. Deixe desativado para Joplin.","MM/DD/AAAA":"DD/MM/AAAA","Modal":"Modal","Moneda":"Moeda","Mostrar hitos en la gráfica":"Mostrar marcos no gráfico","MXN":"MXN","Nivel":"Nível","Normal":"Normal","Notas":"Notas","Notas y tareas":"Notas e tarefas","N° OC":"Nº do pedido de compra","Observaciones":"Observações","Ordenado por ID · causa raíz y plan de mejora":"Ordenado por ID · causa raiz e plano de melhoria","P × I":"P × I","para gestionar proyectos en tu PC (Chrome / Edge).":"para gerenciar projetos no seu PC (Chrome / Edge).","Partida":"Item","PDF":"PDF","PEN":"PEN","Preparando documento":"Preparando documento","Presupuesto":"Orçamento","Presupuesto Total":"Orçamento total","Principal":"Principal","Probabilidad × Impacto · todos los IDs por posición":"Probabilidade × Impacto · todos os IDs por posição","Progreso de partidas":"Progresso dos itens","Progreso general":"Progresso geral","Flow Plan":"Flow Plan","Pronósticos":"Previsões","Proyectos":"Projetos","Próximo ID":"Próximo ID","PV vs EV vs AC acumulado":"PV vs EV vs AC acumulados","R-001":"R-001","Registro del proyecto con fechas inicial y final, etiquetas y recordatorios":"Registro do projeto com datas de início e término, etiquetas e lembretes","Responsable":"Responsável","Responsable(s)":"Responsável(is)","Restablecer todo":"Redefinir tudo","Resumen general del proyecto":"Visão geral do projeto","Riesgo":"Risco","Riesgos":"Riscos","Ruta":"Caminho","Ruta crítica":"Caminho crítico","Saldo":"Saldo","Saldo Disponible":"Saldo disponível","Score":"Score","Seleccionar carpeta":"Selecionar pasta","Serie de IDs de Riesgos":"Série de IDs de riscos","Sistema":"Sistema","Situaciones que requieren atención":"Situações que exigem atenção","Solo los activos suman exposición":"Somente os itens ativos contribuem para a exposição","Tareas":"Tarefas","Tema de interfaz":"Tema da interface","Tipo":"Tipo","Todas las etiquetas":"Todas as etiquetas","Tol. 4–5":"Tol. 4–5","Un solo archivo":"Arquivo único","USD":"USD","V1.0.1 · Datos locales seguros":"V1.0.1 · Dados locais seguros","Vertical":"Vertical","y selecciona el documento; también puedes arrastrarlo directamente a la lista de notas. 3) Los diagramas Mermaid se renderizan solos; si tu versión no los muestra, activa":"e selecione o documento; você também pode arrastá-lo diretamente para a lista de notas. 3) Os diagramas Mermaid são renderizados automaticamente; se sua versão não os exibir, ative","· listas separadas por":"· listas separadas por","Índices SPI y CPI · escala adaptativa":"Índices SPI e CPI · escala adaptativa","Órdenes de cambio e impactos":"Ordens de mudança e impactos","ℹ️ La serie de IDs es acumulativa: al eliminar un riesgo su número se retira permanentemente y el siguiente continúa la secuencia.":"ℹ️ A sequência de IDs é cumulativa: ao excluir um risco, seu número é retirado permanentemente, e o próximo continua a sequência.","☀️ Claro":"☀️ Claro","⚙️ Configuración del Sistema":"⚙️ Configurações do sistema","⚠️ No hay carpeta seleccionada. Usa":"⚠️ Nenhuma pasta selecionada. Use","⚠️ Sin holgura":"⚠️ Sem folga","⚡ Desempeño del Proyecto":"⚡ Desempenho do projeto","⚪ Inactivos":"⚪ Inativos","⚫ Negro OLED":"⚫ Preto OLED","✅ Completada":"✅ Concluída","✨ Nuevo proyecto":"✨ Novo projeto","⬇ Descargar SVG":"⬇ Baixar SVG","⬇ Exportar SVG":"⬇ Exportar SVG","＋ Nueva nota":"＋ Nova nota","＋ Nueva tarea":"＋ Nova tarefa","🌙 Oscuro":"🌙 Escuro","🎯 Matriz de Riesgos":"🎯 Matriz de Riscos","🎯 Ruta crítica":"🎯 Caminho Crítico","👀 En Revisión":"👀 Em Revisão","👁 Vista previa":"👁 Pré-visualização","👥 Actividades por Responsable":"👥 Atividades por Responsável","👥 Equipo del Proyecto":"👥 Equipe do Projeto","💰 Distribución del Presupuesto":"💰 Distribuição do Orçamento","💾 Guardar como…":"💾 Salvar como…","📁 Gestión de Proyectos":"📁 Gestão de Projetos","📂 Carpeta de proyectos":"📂 Pasta de projetos","📂 Importar":"📂 Importar","📂 Seleccionar carpeta":"📂 Selecionar pasta","📄 Horizontal":"📄 Horizontal","📄 Informe PDF del Proyecto":"📄 Relatório PDF do Projeto","📄 Vertical":"📄 Vertical","📅 Cronograma de Actividades":"📅 Cronograma de Atividades","📅 EDT · Cronograma con Ruta Crítica (CPM)":"📅 EAP · Cronograma com Caminho Crítico (CPM)","📅 Festivos (":"📅 Feriados (","📆 Calendario":"📆 Calendário","📈 Curva S del Proyecto":"📈 Curva S do Projeto","📈 Curva S · Valor Ganado":"📈 Curva S · Valor Agregado","📊 Excel":"📊 Excel","📊 Exportar":"📊 Exportar","📊 Gantt EDT con Ruta Crítica":"📊 Gráfico de Gantt da EAP com Caminho Crítico","📊 Resumen de Riesgos":"📊 Resumo de Riscos","📊 Resumen Ejecutivo":"📊 Resumo Executivo","📋 Copiar al portapapeles":"📋 Copiar para a área de transferência","📋 Información General del Proyecto":"📋 Informações Gerais do Projeto","📋 Por Hacer":"📋 A Fazer","📋 Todas":"📋 Todas","📌 Tablero Kanban · Actividades EDT":"📌 Quadro Kanban · Atividades da EAP","📚 Registro Detallado de Riesgos":"📚 Registro Detalhado de Riscos","📚 Todos":"📚 Todos","📝 Exportar todo el proyecto en Markdown":"📝 Exportar todo o projeto em Markdown","📝 Notas y tareas":"📝 Notas e tarefas","📥 Descargar Markdown":"📥 Baixar Markdown","📥 Exportar notas .md":"📥 Exportar notas .md","📥 Generar PDF":"📥 Gerar PDF","📦 Entregables y Documentos":"📦 Entregáveis e Documentos","🔄 Actualizar":"🔄 Atualizar","🔄 Control de Cambios":"🔄 Controle de Mudanças","🔄 En Progreso":"🔄 Em Andamento","🔄 Recalcular":"🔄 Recalcular","🔎 Filtros":"🔎 Filtros","🔔 Activar alarmas":"🔔 Ativar alarmes","🔔 Alertas del Proyecto":"🔔 Alertas do Projeto","🔴 Críticas":"🔴 Críticas","🕓 Log de Actividad":"🕓 Registro de Atividades","🕸️ Diagrama de Red":"🕸️ Diagrama de Rede","🕸️ Diagrama de Red · EDT":"🕸️ Diagrama de Rede · EAP","🚩 Hitos Contractuales":"🚩 Marcos Contratuais","🟢 Activos":"🟢 Ativos","🧬 Diagrama de red vectorial (SVG)":"🧬 Diagrama de rede vetorial (SVG)","🧬 Red · SVG":"🧬 Rede · SVG","🧱 Avance por Categoría":"🧱 Progresso por Categoria","🧾 Partidas Presupuestales":"🧾 Itens Orçamentários","% Avance":"% Progresso","0 = fase (suma de hijos)":"0 = fase (soma dos filhos)",": único, no se reutiliza aunque se eliminen otros riesgos.":": único, não reutilizado mesmo que outros riscos sejam excluídos.","@placeholder:1.1":"@placeholder:1.1","@placeholder:ej.: Reunión, Compras":"@placeholder:ex.: Reunião, Compras","@placeholder:Ej: Día de la Independencia":"@placeholder:Ex.: Dia da Independência","@placeholder:Escribe los detalles…":"@placeholder:Escreva os detalhes…","@placeholder:Escribe o selecciona una etiqueta…":"@placeholder:Digite ou selecione uma etiqueta…","@placeholder:Título de la nota o tarea":"@placeholder:Título da nota ou tarefa","AC":"AC","Aceptar":"Aceitar","Acta":"Ata","acumulados":"acumulados","Alcance":"Escopo","Ambiental":"Ambiental","Aprobada":"Aprovada","Aprobado":"Aprovado","Añadir":"Adicionar","Calidad":"Qualidade","Cerrar esta nota o tarea":"Fechar esta nota ou tarefa","Completada":"Concluída","Contenido / descripción":"Conteúdo / descrição","Dependencias (Ctrl/Cmd para varias)":"Dependências (Ctrl/Cmd para selecionar várias)","Descripción del riesgo":"Descrição do risco","Documento":"Documento","Duración (días)":"Duração (dias)","Día":"Dia","días hábiles":"dias úteis","En curso":"Em andamento","En revisión":"Em revisão","Equipos":"Equipes","está activo.":"está ativo.","Etiquetas (separadas por coma)":"Etiquetas (separadas por vírgula)","EV":"EV","Evitar":"Evitar","Fecha de escritura":"Data de escrita","Fecha de inicio manual":"Data de início manual","Fecha final":"Data final","Fecha inicial":"Data inicial","Fecha planeada":"Data planejada","Fecha real":"Data real","Financiero":"Financeiro","Impacto (1–5)":"Impacto (1–5)","Impacto costo":"Impacto no custo","Impacto tiempo (días)":"Impacto no prazo (dias)","Informe":"Relatório","Las etiquetas nuevas quedarán guardadas como sugerencias para el proyecto.":"Novas etiquetas serão salvas como sugestões para o projeto.","Legal":"Jurídico","Los responsables usados quedan guardados como sugerencias para el proyecto.":"Os responsáveis selecionados serão salvos como sugestões para o projeto.","Mes":"Mês","Mitigar":"Mitigar","Nivel calculado":"Nível calculado","Nombre":"Nome","Nota":"Nota","Obra":"Obra","Opcional; se activará mientras Flow Plan esté abierto.":"Opcional; ficará ativo enquanto o Flow Plan estiver aberto.","Padre (jerarquía)":"Pai (hierarquia)","Pendiente":"Pendente","Plano":"Planta","por mes.":"por mês.","Probabilidad (1–5)":"Probabilidade (1–5)","PV":"PV","R-006":"R-006","Rechazada":"Rejeitada","Rechazado":"Rejeitado","Responsables (coma)":"Responsáveis (separados por vírgula)","RRHH":"RH","Se repiten cada año (MM/DD). Se excluyen cuando el modo":"Repetem-se todos os anos (MM/DD). São excluídos quando o modo","Seguridad":"Segurança","Sin etiquetas seleccionadas":"Nenhuma etiqueta selecionada","Solo aplica si no tiene dependencias":"Aplica-se somente se não tiver dependências","Suministros":"Suprimentos","Tarea":"Tarefa","Tiempo":"Tempo","Transferir":"Transferir","Técnico":"Técnico","Título":"Título","Valores":"Valores","— Raíz —":"— Raiz —","➕ Agregar":"➕ Adicionar","➕ Agregar mes":"➕ Adicionar mês","🇨🇴 Festivos Colombia":"🇨🇴 Feriados da Colômbia","🏷️ Etiquetas Kanban":"🏷️ Etiquetas Kanban","📂 Cargar Excel":"📂 Carregar Excel","📅 Días Festivos":"📅 Feriados","📅 Nueva Actividad":"📅 Nova atividade","📈 Datos mensuales · Curva S":"📈 Dados mensais · Curva S","📊 Descargar Excel":"📊 Baixar Excel","📋 Plan de mejora":"📋 Plano de melhoria","📦 Nuevo Entregable":"📦 Novo entregável","🔄 Nueva Orden de Cambio":"🔄 Nova ordem de mudança","🔍 Causa raíz":"🔍 Causa raiz","🔔 Recordatorio":"🔔 Lembrete","🔢 Consecutivo":"🔢 Número sequencial","🗂️ Nueva Actividad EDT":"🗂️ Nova atividade da EAP","🗑 Limpiar todos":"🗑 Limpar tudo","🚩 Nuevo Hito":"🚩 Novo marco","🛡️ Nuevo Riesgo":"🛡️ Novo risco","🧾 Nueva Partida":"🧾 Novo item de linha","17 festivos de Colombia cargados":"17 feriados da Colômbia carregados","Actividad EDT guardada":"Atividade da EAP salva","Actividad guardada":"Atividade salva","Archivo vacío":"Arquivo vazio","Carpeta \"":"Pasta \"","Configuración guardada":"Configurações salvas","Curva S exportada":"Curva S exportada","Curva S guardada":"Curva S salva","Datos guardados":"Dados salvos","Datos restablecidos":"Dados redefinidos","Descripción requerida":"Descrição obrigatória","EDT exportado":"EDT exportada","EDT recalculado ·":"EDT recalculada ·","El título es obligatorio":"O título é obrigatório","Entregable guardado":"Entregável salvo","Error al guardar":"Erro ao salvar","Error:":"Erro:","Ese festivo ya existe":"Esse feriado já existe","Este navegador no admite notificaciones; se usarán avisos dentro de Flow Plan":"Este navegador não oferece suporte a notificações; serão usados avisos no Flow Plan","Excel exportado en formato compatible (.xls)":"Excel exportado em formato compatível (.xls)","Excel generado ·":"Excel gerado ·","Festivo agregado":"Feriado adicionado","Ficha guardada":"Registro salvo","Guardado \"":"Salvo \"","Hito guardado":"Marco salvo","jsPDF no se cargó. Revisa tu conexión.":"O jsPDF não carregou. Verifique sua conexão.","La fecha inicial no puede ser posterior a la fecha final":"A data inicial não pode ser posterior à data final","Markdown copiado al portapapeles":"Markdown copiado para a área de transferência","Markdown descargado · listo para Joplin":"Markdown baixado · pronto para o Joplin","Movida a":"Movido para","No hay actividades EDT con duración para generar la red":"Não há atividades da EAP com duração para gerar a rede","No hay datos para exportar":"Não há dados para exportar","No se pudieron preparar los datos:":"Não foi possível preparar os dados:","No se pudo copiar:":"Não foi possível copiar:","No se pudo exportar el Excel:":"Não foi possível exportar o Excel:","No se pudo exportar:":"Não foi possível exportar:","No se pudo generar el Markdown:":"Não foi possível gerar o Markdown:","No se pudo generar el PDF:":"Não foi possível gerar o PDF:","No se pudo generar el SVG:":"Não foi possível gerar o SVG:","No se pudo generar la vista previa:":"Não foi possível gerar a visualização prévia:","No se pudo solicitar permiso; se usarán avisos dentro de Flow Plan":"Não foi possível solicitar permissão; serão usados avisos dentro do Flow Plan","Nombre del archivo (sin extensión):":"Nome do arquivo (sem extensão):","Nombre inválido":"Nome inválido","Nombre requerido":"Nome obrigatório","Nota o tarea guardada":"Nota ou tarefa salva","Notas y tareas exportadas a Markdown":"Notas e tarefas exportadas para Markdown","Orden actualizado":"Ordem atualizada","Orden guardada":"Ordem salva","Partida guardada":"Jogo salvo","PDF parcial descargado":"PDF parcial baixado","Permiso denegado":"Permissão negada","Proyecto \"":"Projeto \"","Proyecto eliminado":"Projeto excluído","Proyecto exportado":"Projeto exportado","Proyecto importado · EDT actualizado":"Projeto importado · EDT atualizado","Proyecto nuevo creado":"Novo projeto criado","Riesgo actualizado":"Risco atualizado","Riesgo eliminado · serie preservada":"Risco excluído · série preservada","Riesgo R-":"Risco R-","Riesgos exportados":"Riscos exportados","Se importarán":"Serão importados","Selecciona una carpeta primero":"Selecione uma pasta primeiro","Sin actividades válidas":"Nenhuma atividade válida","Sin datos válidos":"Nenhum dado válido","SVG descargado ·":"SVG baixado ·","Tema:":"Tema:","Usa Chrome o Edge de escritorio":"Use o Chrome ou Edge para desktop","XLSX no disponible":"XLSX indisponível","¿Crear un proyecto nuevo desde la plantilla?":"Criar um novo projeto a partir do modelo?","¿Eliminar \"":"Excluir \"","¿Eliminar actividad EDT?":"Excluir atividade da EAP?","¿Eliminar actividad?":"Excluir atividade?","¿Eliminar el riesgo R-":"Excluir o risco R-","¿Eliminar entregable?":"Excluir entrega?","¿Eliminar hito?":"Excluir marco?","¿Eliminar miembro?":"Excluir membro?","¿Eliminar orden de cambio?":"Excluir ordem de mudança?","¿Eliminar partida?":"Excluir item?","¿Eliminar todos los festivos?":"Excluir todos os feriados?","¿Limpiar el log?":"Limpar o log?","¿Restablecer TODOS los datos a la plantilla inicial?":"Redefinir TODOS os dados para o modelo inicial?","% Avance Físico":"% de avanço físico","A tiempo":"No prazo","Activo":"Ativo","CPI · Costo":"CPI · Custo","CRÍTICA":"CRÍTICA","Cumplido":"Cumprido","EAC · Pronóstico":"EAC · Previsão","En ejecución":"Em execução","Excede presupuesto":"Acima do orçamento","Fecha fin":"Data de término","Fecha inicio":"Data de início","Nombre del proyecto":"Nome do projeto","N° Contrato":"Nº do contrato","Objeto del contrato":"Objeto do contrato","País":"País","Planificación":"Planejamento","Se recalcula con el CPM del EDT":"Recalculado com o CPM da EAP","Sin actividad registrada":"Nenhuma atividade registrada","SPI · Cronograma":"SPI · Cronograma","Suspendido":"Suspenso","Terminado":"Concluído","Cliente":"Cliente","Ciudad":"Cidade","Contratista":"Contratante","Director":"Diretor","Email":"E-mail","Interventor":"Fiscal","Teléfono":"Telefone","Ubicación":"Localização","Plazo (días) · auto EDT":"Prazo (dias) · EAP automática","Agrega una nota o tarea para comenzar.":"Adicione uma nota ou tarefa para começar.","Todavía no hay notas ni tareas":"Ainda não há notas nem tarefas","Idioma de la aplicación":"Idioma do aplicativo","Español":"Espanhol","Inglés":"Inglês","Portugués":"Português","⚠ Retrasado":"⚠ Atrasado","⚠ Sobrecosto":"⚠ Acima do orçamento","Duración contractual":"Duração contratual","Duración EDT (CPM)":"Duração EDT (CPM)","Actividades EDT":"Atividades EDT","Miembros del equipo":"Membros da equipe","Tiempo transcurrido":"Tempo decorrido","Tiempo restante":"Tempo restante","Avance físico":"Progresso físico","Período":"Período","Por hacer":"A fazer","En progreso":"Em andamento","Completadas":"Concluídas","Críticas":"Críticas","Críticos":"Críticos","Altos":"Altos","Medios":"Médios","Bajos":"Baixos","Total registrados":"Total registrados","Activos":"Ativos","Inactivos":"Inativos","IDs retirados":"IDs removidos","Alto":"Alto","Causa raíz":"Causa raiz","Plan de mejora":"Plano de melhoria","Fases / Actividades":"Fases / Atividades","Actividades críticas":"Atividades críticas","Duración (Hábiles)":"Duração (dias úteis)","Inicio → Fin":"Início → Fim","Tamaño":"Tamanho","+ Agregar miembro":"+ Adicionar membro","Enero":"Janeiro","Febrero":"Fevereiro","Marzo":"Março","Abril":"Abril","Mayo":"Maio","Junio":"Junho","Julio":"Julho","Agosto":"Agosto","Septiembre":"Setembro","Octubre":"Outubro","Noviembre":"Novembro","Diciembre":"Dezembro","Flow Plan V1.0.1 · Gestión Integral de Proyectos":"Flow Plan V1.0.1 · Gestão Integrada de Projetos","👥 Responsables del proyecto":"👥 Responsáveis do projeto","Personas que se pueden asignar a las actividades de la EDT / WBS":"Pessoas que podem ser atribuídas às atividades da EAP","registrados":"cadastrados","Rol / cargo":"Função / cargo","@placeholder:Nombre del responsable":"@placeholder:Nome do responsável","@placeholder:Ej.: Residente de obra (opcional)":"@placeholder:Ex.: Engenheiro residente (opcional)","＋ Agregar":"＋ Adicionar","Traer del equipo del proyecto":"Trazer da equipe do projeto","Sin responsables registrados":"Nenhum responsável cadastrado","Los cambios se guardan al instante. Si cambias un nombre, se actualiza en todas las actividades de la EDT; si eliminas un responsable, se quita de las actividades donde estaba asignado.":"As alterações são salvas na hora. Ao renomear alguém, todas as atividades da EAP são atualizadas; ao excluir, a pessoa é removida das atividades em que estava atribuída.","Responsables":"Responsáveis","La lista de responsables se administra en Configuración → Responsables del proyecto.":"A lista de responsáveis é gerenciada em Configurações → Responsáveis do projeto.","Aún no hay responsables registrados.":"Ainda não há responsáveis cadastrados.","Agrégalos en Configuración":"Adicione-os em Configurações","para poder asignarlos.":"para poder atribuí-los.","✏️ Editar responsable":"✏️ Editar responsável","Si cambias el nombre, se actualiza en todas las actividades de la EDT donde aparece.":"Se você alterar o nome, ele será atualizado em todas as atividades da EAP onde aparece.","Escribe el nombre del responsable":"Digite o nome do responsável","Ese responsable ya está registrado":"Esse responsável já está cadastrado","Responsable agregado":"Responsável adicionado","Responsable actualizado":"Responsável atualizado","Responsable eliminado":"Responsável excluído","No hay personas nuevas en el equipo del proyecto":"Não há pessoas novas na equipe do projeto","Responsables agregados desde el equipo:":"Responsáveis adicionados da equipe:","Negrita":"Negrito","☑ Casilla":"☑ Caixa de seleção","Haz clic en una casilla para marcarla":"Clique em uma caixa para marcá-la","@title:Negrita (Ctrl+B)":"@title:Negrito (Ctrl+B)","@title:Convertir la línea en casilla de verificación":"@title:Transformar a linha em caixa de seleção"}};
const UI_MESSAGE_PREFIXES=["Responsables agregados desde el equipo:","17 festivos de Colombia cargados","Actividad EDT guardada","Actividad guardada","Archivo vacío","Carpeta \"","Configuración guardada","Curva S exportada","Curva S guardada","Datos guardados","Datos restablecidos","Descripción requerida","EDT exportado","EDT recalculado ·","El título es obligatorio","Entregable guardado","Error al guardar","Error:","Ese festivo ya existe","Este navegador no admite notificaciones; se usarán avisos dentro de Flow Plan","Excel exportado en formato compatible (.xls)","Excel generado ·","Festivo agregado","Ficha guardada","Guardado \"","Hito guardado","jsPDF no se cargó. Revisa tu conexión.","La fecha inicial no puede ser posterior a la fecha final","Markdown copiado al portapapeles","Markdown descargado · listo para Joplin","Movida a","No hay actividades EDT con duración para generar la red","No hay datos para exportar","No se pudieron preparar los datos:","No se pudo copiar:","No se pudo exportar el Excel:","No se pudo exportar:","No se pudo generar el Markdown:","No se pudo generar el PDF:","No se pudo generar el SVG:","No se pudo generar la vista previa:","No se pudo solicitar permiso; se usarán avisos dentro de Flow Plan","Nombre del archivo (sin extensión):","Nombre inválido","Nombre requerido","Nota o tarea guardada","Notas y tareas exportadas a Markdown","Orden actualizado","Orden guardada","Partida guardada","PDF parcial descargado","Permiso denegado","Proyecto \"","Proyecto eliminado","Proyecto exportado","Proyecto importado · EDT actualizado","Proyecto nuevo creado","Riesgo actualizado","Riesgo eliminado · serie preservada","Riesgo R-","Riesgos exportados","Se importarán","Selecciona una carpeta primero","Sin actividades válidas","Sin datos válidos","SVG descargado ·","Tema:","Usa Chrome o Edge de escritorio","XLSX no disponible","¿Crear un proyecto nuevo desde la plantilla?","¿Eliminar \"","¿Eliminar actividad EDT?","¿Eliminar actividad?","¿Eliminar el riesgo R-","¿Eliminar entregable?","¿Eliminar hito?","¿Eliminar miembro?","¿Eliminar orden de cambio?","¿Eliminar partida?","¿Eliminar todos los festivos?","¿Limpiar el log?","¿Restablecer TODOS los datos a la plantilla inicial?"].map(uiNormalizeText).filter(Boolean).sort((a,b)=>b.length-a.length);
const UI_TEXT_STATE=new WeakMap(),UI_ATTR_STATE=new WeakMap();let UI_DOM_OBSERVER=null;
function uiNormalizeText(value){return String(value==null?"":value).replace(/\s+/g," ").trim();}
function uiLanguageCode(){return DATA&&DATA.config&&["es","en","pt"].includes(DATA.config.idioma)?DATA.config.idioma:"es";}
function uiTranslateString(value,lang,prefixes){const raw=String(value==null?"":value);if(lang==="es")return raw;const leading=(raw.match(/^\s*/)||[""])[0],trailing=(raw.match(/\s*$/)||[""])[0],core=raw.slice(leading.length,raw.length-trailing.length),key=uiNormalizeText(core),dict=UI_TRANSLATIONS[lang]||{};if(Object.prototype.hasOwnProperty.call(dict,key))return leading+dict[key]+trailing;if(prefixes){for(const p of UI_MESSAGE_PREFIXES){if(key.length<=p.length||!key.startsWith(p))continue;const rest=key.slice(p.length);if(/^\s/.test(rest)||/[:\"\-]$/.test(p)){const translated=dict[p];if(typeof translated==="string")return leading+translated+rest+trailing;}}}const dynamic=uiTranslateDynamic(core,lang);return dynamic==null?raw:leading+dynamic+trailing;}
function uiTranslateDynamic(value,lang){const t=uiNormalizeText(value);let m;if((m=t.match(/^(\d+(?:[.,]\d+)?)\s+días?$/i)))return m[1]+(lang==="en"?" days":" dias");if((m=t.match(/^(\d{1,2})\s+(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)$/i))){const months=lang==="en"?{ene:"Jan",feb:"Feb",mar:"Mar",abr:"Apr",may:"May",jun:"Jun",jul:"Jul",ago:"Aug",sep:"Sep",oct:"Oct",nov:"Nov",dic:"Dec"}:{ene:"jan",feb:"fev",mar:"mar",abr:"abr",may:"mai",jun:"jun",jul:"jul",ago:"ago",sep:"set",oct:"out",nov:"nov",dic:"dez"};return m[1]+" "+months[m[2]];}if((m=t.match(/^Tiempo:\s*(.+)$/i)))return(lang==="en"?"Time: ":"Tempo: ")+m[1];if((m=t.match(/^(\d+)\s+cumplidos\s+·\s+(\d+)\s+pendientes$/i)))return lang==="en"?m[1]+" met · "+m[2]+" pending":m[1]+" concluídos · "+m[2]+" pendentes";if((m=t.match(/^(\d+)\s+aprobados\s+·\s+(\d+)\s+pendientes$/i)))return lang==="en"?m[1]+" approved · "+m[2]+" pending":m[1]+" aprovados · "+m[2]+" pendentes";if((m=t.match(/^(\d+)\s+alertas$/i)))return m[1]+(lang==="en"?" alerts":" alertas");if((m=t.match(/^Hito VENCIDO:\s*(.+)$/i)))return(lang==="en"?"Overdue milestone: ":"Marco vencido: ")+m[1];if((m=t.match(/^Fecha\s+(.+?)\s+·\s+avance\s+(.+)$/i)))return(lang==="en"?"Date ":"Data ")+m[1]+(lang==="en"?" · progress ":" · progresso ")+m[2];if((m=t.match(/^Atraso\s+(\d+)\s*d$/i)))return lang==="en"?"Delay: "+m[1]+" d":"Atraso de "+m[1]+" d";if((m=t.match(/^Atrasado\s+(\d+)\s*d$/i)))return lang==="en"?"Late by "+m[1]+" d":"Atrasado há "+m[1]+" d";if((m=t.match(/^Riesgo\s+ALTO\s+(R-\d+:\s*.+)$/i)))return(lang==="en"?"High risk ":"Risco alto ")+m[1];if((m=t.match(/^Partida por agotarse:\s*(.+)$/i)))return(lang==="en"?"Line item nearly depleted: ":"Item orçamentário quase esgotado: ")+m[1];if((m=t.match(/^Saldo\s+(.+)$/i)))return(lang==="en"?"Balance ":"Saldo ")+m[1];return null;}
function uiTranslateTextNode(node,lang){const parent=node.parentElement;if(!parent||parent.closest("script,style,textarea,pre,code,[data-i18n-ignore],.note-item-title,.note-item-body"))return;let rec=UI_TEXT_STATE.get(node);if(!rec)rec={base:node.nodeValue,last:null};else if(node.nodeValue!==rec.last)rec.base=node.nodeValue;const output=uiTranslateString(rec.base,lang,true);if(lang!=="es"&&parent.tagName==="OPTION"&&!parent.hasAttribute("value")&&output!==rec.base)parent.setAttribute("value",uiNormalizeText(rec.base));if(node.nodeValue!==output)node.nodeValue=output;rec.last=output;UI_TEXT_STATE.set(node,rec);}
function uiTranslateElementAttributes(el,lang){if(!el||el.nodeType!==1||el.matches("script,style"))return;let states=UI_ATTR_STATE.get(el);if(!states){states=new Map();UI_ATTR_STATE.set(el,states);}for(const attr of ["placeholder","title","aria-label"]){const current=el.getAttribute(attr);if(current==null)continue;let rec=states.get(attr);if(!rec)rec={base:current,last:null};else if(current!==rec.last)rec.base=current;let output=rec.base;if(lang!=="es"){const key="@"+attr+":"+uiNormalizeText(rec.base),found=(UI_TRANSLATIONS[lang]||{})[key],prefix="@"+attr+":";if(typeof found==="string")output=found.startsWith(prefix)?found.slice(prefix.length):found;}if(current!==output)el.setAttribute(attr,output);rec.last=output;states.set(attr,rec);}}
function uiApplyToRoot(root,lang){if(!root)return;if(root.nodeType===3){uiTranslateTextNode(root,lang);return;}if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;if(root.nodeType===1)uiTranslateElementAttributes(root,lang);const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode())uiTranslateTextNode(walker.currentNode,lang);if(root.querySelectorAll)root.querySelectorAll("*").forEach(el=>uiTranslateElementAttributes(el,lang));}
function uiInstallObserver(){if(UI_DOM_OBSERVER||!document.body)return;UI_DOM_OBSERVER=new MutationObserver(records=>{const lang=uiLanguageCode();records.forEach(record=>{if(record.type==="attributes")uiTranslateElementAttributes(record.target,lang);else if(record.type==="characterData")uiTranslateTextNode(record.target,lang);else record.addedNodes.forEach(node=>uiApplyToRoot(node,lang));});});UI_DOM_OBSERVER.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label"]});}
function uiInstallCanvasTranslation(){const proto=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(!proto||proto.__projectHubI18n)return;const original=proto.fillText;proto.fillText=function(text,...args){return original.call(this,typeof text==="string"?uiTranslateString(text,uiLanguageCode(),true):text,...args);};Object.defineProperty(proto,"__projectHubI18n",{value:true});}
function uiInstallNativeDialogTranslation(){if(window.__projectHubI18nDialogs)return;window.__projectHubI18nDialogs=true;const nativeConfirm=window.confirm.bind(window),nativePrompt=window.prompt.bind(window),nativeAlert=window.alert.bind(window);window.confirm=message=>nativeConfirm(uiTranslateString(message,uiLanguageCode(),true));window.prompt=(message,defaultValue)=>nativePrompt(uiTranslateString(message,uiLanguageCode(),true),defaultValue);window.alert=message=>nativeAlert(uiTranslateString(message,uiLanguageCode(),true));}
function applyUILanguage(root){const lang=uiLanguageCode();if(document.documentElement)document.documentElement.lang=lang;if(!root||root===document.body){const title=document.querySelector("title");if(title)uiApplyToRoot(title,lang);}uiApplyToRoot(root||document.body,lang);if(!root||root===document.body){uiInstallObserver();uiInstallNativeDialogTranslation();}}
function setLanguage(value){const lang=["es","en","pt"].includes(value)?value:"es";if(!DATA||!DATA.config)return;const selector=document.getElementById("cfgLanguage");if(selector&&selector.value!==lang)selector.value=lang;DATA.config.idioma=lang;saveData(true);applyUILanguage();try{if(typeof Chart!=="undefined"&&Chart.instances)Object.values(Chart.instances).forEach(c=>c.update("none"));}catch(e){}try{if(document.getElementById("v-edt").classList.contains("on"))drawGantt();}catch(e){}}
uiInstallCanvasTranslation();

/* ═════ SEED ═════ */
const SEED={
ficha:{nombre:"Torre Corporativa Andina",codigo:"PRY-2026-001",cliente:"Inversiones del Pacífico S.A.",contratista:"Constructora Horizonte Ltda.",interventor:"Supervisión Técnica Global",contrato:"CT-2026-045",objeto:"Diseño y construcción de edificio corporativo de 25 pisos con 4 sótanos",ubicacion:"Av. Principal 1234, Sector Financiero",ciudad:"Bogotá",pais:"Colombia",fechaInicio:"2026-01-15",fechaFin:"2027-06-30",plazo:540,presupuesto:15000000,moneda:"USD",director:"Ing. Carlos Mendoza",email:"cmendoza@horizonte.com",telefono:"+57 300 123 4567",estado:"En ejecución",fase:"Construcción",descripcion:"Edificación corporativa de alta complejidad estructural, certificación LEED Gold."},
equipo:[{nombre:"Carlos Mendoza",rol:"Director de Proyecto",email:"cmendoza@h.com"},{nombre:"Ana Rodríguez",rol:"Residente de Obra",email:"arodriguez@h.com"},{nombre:"Luis Pérez",rol:"Ing. Estructural",email:"lperez@h.com"},{nombre:"María Gómez",rol:"Control de Calidad",email:"mgomez@h.com"}],
hitos:[{id:1,nombre:"Acta de inicio",fechaPlan:"2026-01-15",fechaReal:"2026-01-15",avance:100,obs:"Cumplido a tiempo"},{id:2,nombre:"Diseños definitivos aprobados",fechaPlan:"2026-03-30",fechaReal:"2026-04-05",avance:100,obs:"Retraso de 5 días"},{id:3,nombre:"Cimentación completa",fechaPlan:"2026-07-15",fechaReal:"2026-07-20",avance:100,obs:"Lluvia afectó cronograma"},{id:4,nombre:"Estructura piso 10",fechaPlan:"2026-11-09",fechaReal:"",avance:75,obs:"En ejecución"},{id:5,nombre:"Estructura completa",fechaPlan:"2027-02-28",fechaReal:"",avance:30,obs:""},{id:6,nombre:"Instalaciones especiales",fechaPlan:"2027-04-30",fechaReal:"",avance:10,obs:""},{id:7,nombre:"Acabados e interventoría",fechaPlan:"2027-06-15",fechaReal:"",avance:0,obs:""},{id:8,nombre:"Entrega final",fechaPlan:"2027-06-30",fechaReal:"",avance:0,obs:""}],
curvaS:[{mes:"Ene 2026",pv:450000,ev:450000,ac:445000},{mes:"Feb 2026",pv:1050000,ev:1040000,ac:1060000},{mes:"Mar 2026",pv:1850000,ev:1820000,ac:1870000},{mes:"Abr 2026",pv:2900000,ev:2850000,ac:2920000},{mes:"May 2026",pv:4100000,ev:4020000,ac:4150000},{mes:"Jun 2026",pv:5400000,ev:5300000,ac:5450000},{mes:"Jul 2026",pv:6800000,ev:6680000,ac:6850000},{mes:"Ago 2026",pv:8200000,ev:8050000,ac:8300000},{mes:"Sep 2026",pv:9600000,ev:9420000,ac:9700000},{mes:"Oct 2026",pv:11000000,ev:10800000,ac:11100000},{mes:"Nov 2026",pv:12300000,ev:12050000,ac:12400000}],
partidas:[{codigo:"1.0",nombre:"Administración y financieros",presupuesto:1200000,comprometido:950000,ejecutado:920000},{codigo:"2.0",nombre:"Predio y estudios",presupuesto:800000,comprometido:780000,ejecutado:780000},{codigo:"3.0",nombre:"Cimentación y estructura",presupuesto:5500000,comprometido:4200000,ejecutado:3800000},{codigo:"4.0",nombre:"Arquitectura y acabados",presupuesto:3200000,comprometido:1500000,ejecutado:1200000},{codigo:"5.0",nombre:"Instalaciones especiales",presupuesto:2800000,comprometido:1100000,ejecutado:900000},{codigo:"6.0",nombre:"Urbanismo y exteriores",presupuesto:900000,comprometido:300000,ejecutado:250000},{codigo:"7.0",nombre:"Imprevistos (5%)",presupuesto:600000,comprometido:0,ejecutado:0}],
actividades:[{id:1,nombre:"Excavación y demolición",responsable:"Ana Rodríguez",inicio:"2026-01-20",fin:"2026-03-15",avance:100,estado:"done"},{id:2,nombre:"Cimentación",responsable:"Ana Rodríguez",inicio:"2026-03-16",fin:"2026-07-10",avance:100,estado:"done"},{id:3,nombre:"Estructura niveles 1-10",responsable:"Luis Pérez",inicio:"2026-07-11",fin:"2026-11-30",avance:75,estado:"progress"},{id:4,nombre:"Estructura niveles 11-20",responsable:"Luis Pérez",inicio:"2026-12-01",fin:"2027-02-28",avance:10,estado:"progress"},{id:5,nombre:"Mampostería",responsable:"Ana Rodríguez",inicio:"2027-01-15",fin:"2027-03-30",avance:0,estado:"pending"},{id:6,nombre:"Instalaciones eléctricas",responsable:"Subcont. Eléctrico",inicio:"2027-02-01",fin:"2027-04-30",avance:0,estado:"pending"},{id:7,nombre:"Acabados interiores",responsable:"Ana Rodríguez",inicio:"2027-04-01",fin:"2027-06-15",avance:0,estado:"pending"},{id:8,nombre:"Entrega y legalización",responsable:"Carlos Mendoza",inicio:"2027-06-16",fin:"2027-06-30",avance:0,estado:"pending"}],
cambios:[{id:"OC-001",descripcion:"Modificación diseño fachada principal",tipo:"Alcance",impactoCosto:180000,impactoTiempo:15,estado:"Aprobada",fecha:"2026-05-10"},{id:"OC-002",descripcion:"Refuerzo estructural sótano 3",tipo:"Técnico",impactoCosto:95000,impactoTiempo:7,estado:"Aprobada",fecha:"2026-08-22"},{id:"OC-003",descripcion:"Ampliación área de parqueaderos",tipo:"Alcance",impactoCosto:220000,impactoTiempo:20,estado:"En revisión",fecha:"2026-10-15"}],
riesgos:[{id:1,riesgo:"Retraso en entrega de materiales",categoria:"Suministros",prob:3,imp:4,estrategia:"Mitigar",responsable:"Ana Rodríguez",causaRaiz:"Proveedores con capacidad limitada y sin contratos de respaldo",planMejora:"Calificar 3 proveedores alternos y firmar contratos marco con penalidad",activo:true},{id:2,riesgo:"Condiciones climáticas adversas",categoria:"Ambiental",prob:4,imp:3,estrategia:"Transferir",responsable:"Carlos Mendoza",causaRaiz:"Temporada de lluvias abril–mayo con alta probabilidad de tormentas",planMejora:"Póliza TODO constructor y holguras climáticas en cronograma",activo:true},{id:3,riesgo:"Falla en equipo de izamiento",categoria:"Equipos",prob:2,imp:5,estrategia:"Mitigar",responsable:"Luis Pérez",causaRaiz:"Equipos con más de 5 años y mantenimiento preventivo insuficiente",planMejora:"Mantenimiento mensual certificado y grúa de respaldo en sitio",activo:true},{id:4,riesgo:"Variación costos de insumos",categoria:"Financiero",prob:3,imp:3,estrategia:"Aceptar",responsable:"Finanzas",causaRaiz:"Volatilidad del mercado de materiales y tipo de cambio",planMejora:"Fijar precios 6 meses y reserva de contingencia del 5%",activo:true},{id:5,riesgo:"Rotación de personal clave",categoria:"RRHH",prob:2,imp:3,estrategia:"Mitigar",responsable:"Carlos Mendoza",causaRaiz:"Mercado laboral competitivo, salarios bajo promedio del sector",planMejora:"Bonos por hito cumplido y programa de capacitación continua",activo:false}],
entregables:[{codigo:"E-001",nombre:"Acta de inicio",tipo:"Documento",responsable:"Carlos Mendoza",fecha:"2026-01-15",estado:"Aprobado",avance:100},{codigo:"E-002",nombre:"Diseños arquitectónicos",tipo:"Plano",responsable:"Luis Pérez",fecha:"2026-03-30",estado:"Aprobado",avance:100},{codigo:"E-003",nombre:"Cimentación ejecutada",tipo:"Obra",responsable:"Ana Rodríguez",fecha:"2026-07-15",estado:"Aprobado",avance:100},{codigo:"E-004",nombre:"Estructura completa",tipo:"Obra",responsable:"Ana Rodríguez",fecha:"2027-02-28",estado:"En curso",avance:30},{codigo:"E-005",nombre:"Informe final de interventoría",tipo:"Informe",responsable:"Interventor",fecha:"2027-06-30",estado:"Pendiente",avance:0}],
edt:[{id:1,codigo:"1",nombre:"Fase 1 · Estudios y Diseños",padre:null,responsables:["Luis Pérez"],duracion:0,dependencias:[],fechaInicioManual:"2026-01-15",kb:"done",tags:["Fase"]},{id:2,codigo:"1.1",nombre:"Estudios preliminares",padre:1,responsables:["Luis Pérez"],duracion:15,dependencias:[],fechaInicioManual:"",kb:"done",tags:["Diseño"]},{id:3,codigo:"1.2",nombre:"Diseños arquitectónicos",padre:1,responsables:["Luis Pérez","María Gómez"],duracion:30,dependencias:[2],fechaInicioManual:"",kb:"done",tags:["Diseño","Arquitectura"]},{id:4,codigo:"1.3",nombre:"Diseños estructurales",padre:1,responsables:["Luis Pérez"],duracion:25,dependencias:[3],fechaInicioManual:"",kb:"review",tags:["Diseño","Estructura"]},{id:5,codigo:"2",nombre:"Fase 2 · Permisos y Construcción",padre:null,responsables:["Carlos Mendoza"],duracion:0,dependencias:[],fechaInicioManual:"",kb:"inprogress",tags:["Fase"]},{id:6,codigo:"2.1",nombre:"Permisos y licencias",padre:5,responsables:["Carlos Mendoza"],duracion:20,dependencias:[4],fechaInicioManual:"",kb:"inprogress",tags:["Legal"]},{id:7,codigo:"2.2",nombre:"Excavación",padre:5,responsables:["Ana Rodríguez"],duracion:25,dependencias:[6],fechaInicioManual:"",kb:"inprogress",tags:["Obra"]},{id:8,codigo:"2.3",nombre:"Cimentación",padre:5,responsables:["Ana Rodríguez"],duracion:40,dependencias:[7],fechaInicioManual:"",kb:"todo",tags:["Obra","Estructura"]},{id:9,codigo:"2.4",nombre:"Estructura",padre:5,responsables:["Ana Rodríguez","Luis Pérez"],duracion:90,dependencias:[8],fechaInicioManual:"",kb:"todo",tags:["Obra","Estructura"]},{id:10,codigo:"3",nombre:"Fase 3 · Acabados y Entrega",padre:null,responsables:["María Gómez"],duracion:0,dependencias:[],fechaInicioManual:"",kb:"todo",tags:["Fase"]},{id:11,codigo:"3.1",nombre:"Mampostería",padre:10,responsables:["Ana Rodríguez"],duracion:45,dependencias:[9],fechaInicioManual:"",kb:"todo",tags:["Obra"]},{id:12,codigo:"3.2",nombre:"Instalaciones",padre:10,responsables:["Ana Rodríguez"],duracion:60,dependencias:[9],fechaInicioManual:"",kb:"todo",tags:["Obra","MEP"]},{id:13,codigo:"3.3",nombre:"Acabados",padre:10,responsables:["María Gómez"],duracion:50,dependencias:[11,12],fechaInicioManual:"",kb:"todo",tags:["Obra","Acabados"]},{id:14,codigo:"3.4",nombre:"Entrega final",padre:10,responsables:["Carlos Mendoza"],duracion:10,dependencias:[13],fechaInicioManual:"",kb:"todo",tags:["Entrega","Legal"]}],
log:[],
notas:[],
config:{moneda:"USD",fecha:"es-ES",theme:"light",sidebar:false,weekend:false,riesgoSeq:6,mdOpts:{mermaid:true,json:true,log:true,yaml:false},edtTagHistory:[],
festivos:[{mes:1,dia:1,nombre:"Año Nuevo"},{mes:1,dia:6,nombre:"Reyes Magos"},{mes:3,dia:23,nombre:"San José"},{mes:4,dia:17,nombre:"Jueves Santo"},{mes:4,dia:18,nombre:"Viernes Santo"},{mes:5,dia:1,nombre:"Día del Trabajo"},{mes:6,dia:2,nombre:"Ascensión"},{mes:6,dia:23,nombre:"Corpus Christi"},{mes:6,dia:30,nombre:"Sagrado Corazón"},{mes:7,dia:20,nombre:"Independencia"},{mes:8,dia:7,nombre:"Batalla de Boyacá"},{mes:8,dia:18,nombre:"Asunción"},{mes:10,dia:13,nombre:"Día de la Raza"},{mes:11,dia:3,nombre:"Todos los Santos"},{mes:11,dia:17,nombre:"Independencia Cartagena"},{mes:12,dia:8,nombre:"Inmaculada Concepción"},{mes:12,dia:25,nombre:"Navidad"}]}};
const ARRAYS=["equipo","hitos","curvaS","partidas","actividades","cambios","riesgos","entregables","log","notas"];

function normalizeData(raw){
  const p=(raw&&typeof raw==="object")?raw:{};
  const d=Object.assign(clone(SEED),p);
  d.config=Object.assign(clone(SEED.config),p.config||{});
  d.config.mdOpts=Object.assign({mermaid:true,json:true,log:true,yaml:false},(p.config&&p.config.mdOpts)||{});
  d.config.idioma=["es","en","pt"].includes(d.config.idioma)?d.config.idioma:"es";
  d.config.edtTagHistory=Array.isArray(d.config.edtTagHistory)?d.config.edtTagHistory.map(x=>String(x).trim()).filter(Boolean):[];
  d.config.edtResponsibleHistory=Array.isArray(d.config.edtResponsibleHistory)?d.config.edtResponsibleHistory.map(x=>String(x).trim()).filter(Boolean):[];
  d.ficha=Object.assign(clone(SEED.ficha),p.ficha||{});
  let src=Array.isArray(p.edt)?p.edt:(Array.isArray(p.edtActividades)?p.edtActividades:null);
  d.edt=Array.isArray(src)?clone(src):clone(SEED.edt);delete d.edtActividades;
  if(p.config&&p.config.incluirFinSemana!==undefined&&p.config.weekend===undefined)d.config.weekend=!!p.config.incluirFinSemana;
  d.config.weekend=!!d.config.weekend;d.config.sidebar=!!d.config.sidebar;
  if(["light","dark","oled"].indexOf(d.config.theme)<0)d.config.theme="light";
  if(!Array.isArray(d.config.festivos))d.config.festivos=clone(SEED.config.festivos);
  d.config.festivos=d.config.festivos.filter(f=>f&&+f.mes>=1&&+f.mes<=12&&+f.dia>=1&&+f.dia<=31).map(f=>({mes:+f.mes,dia:+f.dia,nombre:String(f.nombre||"Festivo")}));
  ARRAYS.forEach(k=>{if(!Array.isArray(d[k]))d[k]=clone(SEED[k]);});
  d.notas=d.notas.filter(Boolean).map((n,i)=>{
    const rawTags=Array.isArray(n.tags)?n.tags:(Array.isArray(n.etiquetas)?n.etiquetas:String(n.etiquetas||"").split(/[|,]/));
    return{id:+n.id||Date.now()+i,tipo:(String(n.tipo||n.type||"nota").toLowerCase()==="tarea"?"tarea":"nota"),
      titulo:String(n.titulo||n.title||"Sin título"),contenido:String(n.contenido||n.content||""),
      tags:Array.from(new Set(rawTags.map(x=>String(x).trim()).filter(Boolean))),
      fechaInicio:String(n.fechaInicio||n.startDate||"").slice(0,10),fechaFin:String(n.fechaFin||n.endDate||"").slice(0,10),
      createdAt:String(n.createdAt||n.fechaEscrita||n.created||new Date().toISOString()),
      updatedAt:String(n.updatedAt||n.fechaActualizada||n.createdAt||n.fechaEscrita||new Date().toISOString()),
      reminder:String(n.reminder||n.recordatorio||"").slice(0,16),
      completada:n.completada===true||n.done===true||n.closed===true,
      reminderNotifiedAt:String(n.reminderNotifiedAt||"")};
  });
  d.actividades=d.actividades.filter(Boolean).map((a,i)=>({id:+a.id||Date.now()+i,nombre:String(a.nombre||"Actividad"),responsable:String(a.responsable||""),inicio:String(a.inicio||"").slice(0,10),fin:String(a.fin||"").slice(0,10),avance:Math.max(0,Math.min(100,+a.avance||0)),estado:["pending","progress","done"].indexOf(a.estado)>=0?a.estado:"pending"}));
  d.hitos=d.hitos.filter(Boolean).map((h,i)=>({id:+h.id||Date.now()+i,nombre:String(h.nombre||"Hito"),fechaPlan:String(h.fechaPlan||"").slice(0,10),fechaReal:String(h.fechaReal||"").slice(0,10),avance:Math.max(0,Math.min(100,+h.avance||0)),obs:String(h.obs||"")}));
  d.entregables=d.entregables.filter(Boolean).map(e=>({codigo:String(e.codigo||""),nombre:String(e.nombre||""),tipo:String(e.tipo||"Documento"),responsable:String(e.responsable||""),fecha:String(e.fecha||"").slice(0,10),estado:String(e.estado||"Pendiente"),avance:Math.max(0,Math.min(100,+e.avance||0))}));
  d.curvaS=d.curvaS.filter(Boolean).map(c=>({mes:String(c.mes||""),pv:+c.pv||0,ev:+c.ev||0,ac:+c.ac||0}));
  d.partidas=d.partidas.filter(Boolean).map(x=>({codigo:String(x.codigo||""),nombre:String(x.nombre||""),presupuesto:+x.presupuesto||0,comprometido:+x.comprometido||0,ejecutado:+x.ejecutado||0}));
  d.cambios=d.cambios.filter(Boolean).map(x=>({id:String(x.id||""),descripcion:String(x.descripcion||""),tipo:String(x.tipo||"Alcance"),impactoCosto:+x.impactoCosto||0,impactoTiempo:+x.impactoTiempo||0,estado:String(x.estado||"En revisión"),fecha:String(x.fecha||"").slice(0,10)}));
  d.equipo=d.equipo.filter(Boolean).map(x=>({nombre:String(x.nombre||""),rol:String(x.rol||""),email:String(x.email||"")}));
  const seen=new Set();let auto=d.edt.reduce((m,a)=>Math.max(m,+((a&&a.id)||0)),0);
  d.edt=d.edt.filter(a=>a&&typeof a==="object").map(a=>{
    let id=+a.id;if(!id||seen.has(id))id=++auto;while(seen.has(id))id=++auto;seen.add(id);
    const kbRaw=a.kb||a.estadoKanban||"todo";
    const tg=Array.isArray(a.tags)?a.tags:(Array.isArray(a.etiquetas)?a.etiquetas:String(a.etiquetas||a.tags||"").split(/[|,]/));
    const rp=Array.isArray(a.responsables)?a.responsables:String(a.responsables||"").split(/[|,]/);
    const dp=Array.isArray(a.dependencias)?a.dependencias:String(a.dependencias||"").split(/[|,]/);
    let fi=a.fechaInicioManual;if(fi instanceof Date)fi=fDate(fi);
    return{id,codigo:String(a.codigo||""),nombre:String(a.nombre||"Actividad"),padre:(a.padre===""||a.padre==null)?null:+a.padre,
      responsables:rp.map(s=>String(s).trim()).filter(Boolean),duracion:Math.max(0,+a.duracion||0),
      dependencias:dp.map(s=>+String(s).trim()).filter(n=>!isNaN(n)&&n>0),fechaInicioManual:String(fi||"").slice(0,10),
      kb:KB_STATES.indexOf(kbRaw)>=0?kbRaw:"todo",tags:Array.from(new Set(tg.map(s=>String(s).trim()).filter(Boolean)))};});
  d.config.edtTagHistory=Array.from(new Set(d.config.edtTagHistory.concat(d.edt.flatMap(a=>a.tags||[]))));
  {const hadReg=Array.isArray(p.config&&p.config.responsables),reg=[],idx={};
   const addR=(n,r)=>{n=String(n==null?"":n).trim().replace(/\s+/g," ");if(!n)return;const k=respKey(n);if(idx[k]!=null){if(r&&!reg[idx[k]].rol)reg[idx[k]].rol=String(r).trim();return;}idx[k]=reg.length;reg.push({nombre:n,rol:String(r||"").trim()});};
   (hadReg?p.config.responsables:[]).forEach(x=>{if(x&&typeof x==="object")addR(x.nombre,x.rol);else addR(x,"");});
   d.edt.forEach(a=>(a.responsables||[]).forEach(n=>addR(n,"")));
   if(!hadReg)d.config.edtResponsibleHistory.forEach(n=>addR(n,""));
   d.edt.forEach(a=>{const seen=new Set();a.responsables=(a.responsables||[]).map(n=>reg[idx[respKey(n)]].nombre).filter(n=>{const k=respKey(n);if(seen.has(k))return false;seen.add(k);return true;});});
   reg.sort((a,b)=>a.nombre.localeCompare(b.nombre,"es",{sensitivity:"base"}));d.config.responsables=reg;}
  const map={};d.edt.forEach(a=>map[a.id]=a);
  d.edt.forEach(a=>{if(a.padre!=null&&(isNaN(a.padre)||!map[a.padre]||a.padre===a.id))a.padre=null;});
  d.edt.forEach(a=>{const s=new Set([a.id]);let cur=a.padre,g=0;while(cur!=null&&g++<500){if(s.has(cur)){a.padre=null;break;}s.add(cur);cur=map[cur]?map[cur].padre:null;}});
  d.edt.forEach(a=>{a.dependencias=Array.from(new Set(a.dependencias.filter(n=>map[n]&&n!==a.id)));});
  const reach=(f,t)=>{const st=[f],v=new Set();let g=0;while(st.length&&g++<20000){const c=st.pop();if(c===t)return true;if(v.has(c))continue;v.add(c);const n=map[c];if(n)(n.dependencias||[]).forEach(x=>st.push(x));}return false;};
  d.edt.forEach(a=>{a.dependencias=a.dependencias.filter(dep=>!reach(dep,a.id));});
  d.riesgos=d.riesgos.filter(Boolean).map((r,i)=>({id:+r.id||(i+1),riesgo:String(r.riesgo||""),categoria:String(r.categoria||"Técnico"),prob:Math.max(1,Math.min(5,+r.prob||3)),imp:Math.max(1,Math.min(5,+r.imp||3)),estrategia:String(r.estrategia||"Mitigar"),responsable:String(r.responsable||""),causaRaiz:String(r.causaRaiz||""),planMejora:String(r.planMejora||""),activo:r.activo!==false}));
  d.config.riesgoSeq=Math.max(+d.config.riesgoSeq||1,d.riesgos.reduce((m,r)=>Math.max(m,+r.id||0),0)+1);
  return d;
}
let DATA=(()=>{try{const r=localStorage.getItem(KEY);if(r)return normalizeData(JSON.parse(r));}catch(e){}return normalizeData(clone(SEED));})();
let charts={},respChart=null,showCrit=true,orient="portrait",kbFilter="all",riskFilter="activos";
const desktopMode=!!window.projectHubDesktop;
const savedDesktopProject=desktopMode?localStorage.getItem("projectHubPortableActiveProject"):null;
let dirHandle=null,fileHandle=savedDesktopProject?{name:savedDesktopProject}:null,projName=savedDesktopProject?savedDesktopProject.replace(/\.json$/i,""):"",dragAct=null,dragEnt=null,kbDrag=null;

function saveData(silent){try{localStorage.setItem(KEY,JSON.stringify(DATA));if(!silent){addLog("Datos guardados");toast("Datos guardados","ok");}if((dirHandle&&fileHandle)||(desktopMode&&fileHandle))autoSave().catch(()=>{});}catch(e){if(!silent)toast("Error al guardar","bad");}}
function addLog(m){DATA.log.unshift({fecha:new Date().toISOString(),mensaje:m});if(DATA.log.length>250)DATA.log.length=250;}
function toast(m,t){const e=document.getElementById("toast");if(!e)return;e.textContent=m;e.className="toast on "+(t||"");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),3000);}
function money(n,d){if(n==null||isNaN(n))return"—";const s={USD:"$",EUR:"€",COP:"$",MXN:"$",PEN:"S/",ARS:"$",CLP:"$"}[DATA.config.moneda]||"$";return s+Number(n).toLocaleString("es-ES",{minimumFractionDigits:d||0,maximumFractionDigits:d||0});}
function compact(n){if(n==null||isNaN(n))return"—";const a=Math.abs(n);if(a>=1e6)return(n/1e6).toFixed(1)+"M";if(a>=1e3)return(n/1e3).toFixed(0)+"K";return String(n);}
function fmtD(v){if(!v)return"—";try{return pDate(v).toLocaleDateString(DATA.config.fecha||"es-ES");}catch(e){return String(v);}}
function statBadge(s){const m={"Aprobado":"b-ok","En curso":"b-warn","Pendiente":"b-gray","Aprobada":"b-ok","En revisión":"b-warn","Rechazada":"b-bad"};return'<span class="badge '+(m[s]||"b-gray")+'">'+esc(s)+'</span>';}
function themeColors(){const dark=document.body.classList.contains("dark")||document.body.classList.contains("oled"),oled=document.body.classList.contains("oled");
return{dark,oled,grid:dark?"rgba(120,160,210,.12)":"rgba(22,104,227,.09)",text:dark?"#9db2cc":"#4a5f7a",surface:oled?"#060606":(dark?"#0f1b2d":"#ffffff"),surface2:oled?"#0c0c0c":(dark?"#152438":"#f6f9fd")};}
const LIGHT={dark:false,grid:"rgba(22,104,227,.10)",text:"#4a5f7a",surface:"#ffffff",surface2:"#f6f9fd"};

/* ═════ NAV / THEME / MODAL ═════ */
function toggleSidebar(){const s=document.getElementById("sidebar");s.classList.toggle("collapsed");DATA.config.sidebar=s.classList.contains("collapsed");try{localStorage.setItem(KEY,JSON.stringify(DATA));}catch(e){}setTimeout(()=>{if(document.getElementById("v-edt").classList.contains("on"))drawGantt();},360);}
function applyTheme(){const t=DATA.config.theme||"light";document.body.classList.remove("dark","oled");if(t!=="light")document.body.classList.add(t);
const ic=document.getElementById("themeIcon");if(ic)ic.innerHTML=t==="light"?'<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>':'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>';
document.querySelectorAll(".topt").forEach(e=>e.classList.toggle("on",e.dataset.th===t));}
function setTheme(t){DATA.config.theme=t;applyTheme();saveData(true);renderDashboard();renderCurvaFull();refreshEdt();renderKanban();toast("Tema: "+({light:"Claro",dark:"Oscuro",oled:"Negro OLED"}[t]),"ok");}
function cycleTheme(){const o=["light","dark","oled"];setTheme(o[(o.indexOf(DATA.config.theme||"light")+1)%3]);}
const TITLES={dashboard:["Dashboard Ejecutivo","Resumen general del proyecto"],ficha:["Ficha del Proyecto","Datos contractuales"],hitos:["Hitos Contractuales","Entregables clave del contrato"],curvaS:["Curva S · EVM","Análisis del Valor Ganado"],costos:["Control de Costos","Presupuesto y ejecución"],cronograma:["Cronograma","Planificación temporal"],kanban:["Kanban EDT","Tablero interactivo de actividades"],cambios:["Control de Cambios","Órdenes de cambio"],riesgos:["Gestión de Riesgos","Serie de ID acumulativa"],edt:["EDT / WBS","Cronograma con Ruta Crítica"],entregables:["Entregables","Productos del proyecto"],log:["Log de Actividad","Historial del sistema"],config:["Configuración","Ajustes y exportación del proyecto"],notas:["Notas y tareas","Seguimiento y recordatorios del proyecto"]};
document.querySelectorAll(".nav-item").forEach(it=>it.addEventListener("click",()=>{const v=it.dataset.v;
document.querySelectorAll(".nav-item").forEach(x=>x.classList.remove("on"));it.classList.add("on");
document.querySelectorAll(".view").forEach(x=>x.classList.remove("on"));const s=document.getElementById("v-"+v);if(s)s.classList.add("on");
const t=TITLES[v]||["",""];document.getElementById("vTitle").textContent=t[0];document.getElementById("vCrumb").textContent=t[1];
window.scrollTo({top:0,behavior:"smooth"});
setTimeout(()=>{if(v==="dashboard")renderDashboard();if(v==="curvaS")renderCurvaFull();if(v==="edt")refreshEdt();if(v==="kanban")renderKanban();if(v==="cronograma")renderCronograma();if(v==="config")renderMdStats();if(v==="notas")renderNotas();},60);}));
function openModal(title,body,onSave,large){document.getElementById("mTitle").innerHTML=title;document.getElementById("mBody").innerHTML=body;
document.getElementById("modalBox").classList.toggle("lg",!!large);document.getElementById("modal").classList.add("on");
const sv=document.getElementById("mSave");sv.textContent="Guardar";sv.onclick=()=>{try{if(onSave()!==false)closeModal();}catch(e){toast("Error: "+e.message,"bad");}};}
function closeModal(){document.getElementById("modal").classList.remove("on");const s=document.getElementById("mSave");if(s)s.textContent="Guardar";}
document.getElementById("modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();closePdfModal();closeProjects();closeNetwork();}});
const val=id=>{const e=document.getElementById(id);return e?e.value:"";};
const num=id=>{const v=parseFloat(val(id));return isNaN(v)?0:v;};

/* ═════ CALENDARIO ═════ */
function isWork(d){if(DATA.config.weekend)return true;const w=d.getDay();if(w===0||w===6)return false;return!(DATA.config.festivos||[]).some(x=>x.mes===d.getMonth()+1&&x.dia===d.getDate());}
function nextWork(d){const x=new Date(d);let i=0;while(!isWork(x)&&i<400){x.setDate(x.getDate()+1);i++;}return x;}
function prevWork(d){const x=new Date(d);let i=0;while(!isWork(x)&&i<400){x.setDate(x.getDate()-1);i++;}return x;}
function addWork(s,n){const x=new Date(s);if(n<=0)return x;if(DATA.config.weekend){x.setDate(x.getDate()+n);return x;}let a=0,i=0;while(a<n&&i<4000){x.setDate(x.getDate()+1);if(isWork(x))a++;i++;}return x;}
function subWork(s,n){const x=new Date(s);if(n<=0)return x;if(DATA.config.weekend){x.setDate(x.getDate()-n);return x;}let a=0,i=0;while(a<n&&i<4000){x.setDate(x.getDate()-1);if(isWork(x))a++;i++;}return x;}
function toggleCalendar(){DATA.config.weekend=document.getElementById("tgWeekend").checked;saveData(true);refreshEdt();renderKanban();renderFicha();renderMdStats();toast(DATA.config.weekend?"Modo calendario: todos los días":"Modo días hábiles","ok");}
function updateFestCount(){const e=document.getElementById("festCount");if(e)e.textContent=(DATA.config.festivos||[]).length;}
function openFestivos(){const f=DATA.config.festivos||[];const l=f.map((x,i)=>({x,i})).sort((a,b)=>a.x.mes-b.x.mes||a.x.dia-b.x.dia);
const html=l.length?l.map(({x,i})=>'<div class="fest"><div class="fi"><span class="fd">'+String(x.dia).padStart(2,"0")+"/"+String(x.mes).padStart(2,"0")+'</span><span class="fn">'+esc(x.nombre)+'</span><span class="fm">'+MONTHS[x.mes-1]+'</span></div><button class="icon-btn del" onclick="delFestivo('+i+')">🗑</button></div>').join(""):'<div class="empty"><span class="em">📅</span><b>Sin festivos</b></div>';
openModal("📅 Días Festivos",'<div class="note" style="margin-top:0;margin-bottom:12px">Se repiten cada año (MM/DD). Se excluyen cuando el modo <b>días hábiles</b> está activo.</div><div style="max-height:280px;overflow-y:auto">'+html+'</div><div class="fest-add"><div class="fg"><label>Mes</label><select id="fMes">'+MONTHS.map((m,i)=>'<option value="'+(i+1)+'">'+m+'</option>').join("")+'</select></div><div class="fg"><label>Día</label><select id="fDia">'+Array.from({length:31},(_,i)=>'<option>'+(i+1)+'</option>').join("")+'</select></div><button class="btn btn-p btn-sm" onclick="addFestivo()">➕ Agregar</button></div><div class="fg full" style="margin-top:11px"><label>Nombre</label><input id="fNom" placeholder="Ej: Día de la Independencia"></div><div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);display:flex;gap:7px;flex-wrap:wrap"><button class="btn btn-sm" onclick="loadCO()">🇨🇴 Festivos Colombia</button><button class="btn btn-sm" onclick="clearFest()">🗑 Limpiar todos</button></div>',()=>{saveData(true);refreshEdt();renderKanban();updateFestCount();},true);}
function addFestivo(){const mes=+val("fMes"),dia=+val("fDia"),n=val("fNom").trim();if(DATA.config.festivos.some(x=>x.mes===mes&&x.dia===dia)){toast("Ese festivo ya existe","bad");return;}DATA.config.festivos.push({mes,dia,nombre:n||"Festivo"});saveData(true);updateFestCount();toast("Festivo agregado","ok");openFestivos();}
function delFestivo(i){DATA.config.festivos.splice(i,1);saveData(true);updateFestCount();openFestivos();}
function clearFest(){if(!confirm("¿Eliminar todos los festivos?"))return;DATA.config.festivos=[];saveData(true);updateFestCount();openFestivos();}
function loadCO(){DATA.config.festivos=clone(SEED.config.festivos);saveData(true);updateFestCount();toast("17 festivos de Colombia cargados","ok");openFestivos();}

/* ═════ CPM ═════ */
function edtLevel(id,memo,guard){memo=memo||{};guard=guard||new Set();if(memo[id]!==undefined)return memo[id];if(guard.has(id))return 0;
const a=DATA.edt.find(x=>x.id===id);if(!a||a.padre==null){memo[id]=0;return 0;}guard.add(id);const v=1+edtLevel(a.padre,memo,guard);guard.delete(id);memo[id]=v;return v;}
function hierSort(list){const map={};list.forEach(a=>map[a.id]=a);const out=[],seen=new Set();
const visit=(id,g)=>{g=g||new Set();if(seen.has(id)||g.has(id))return;g.add(id);const a=map[id];if(!a)return;
if(a.padre!=null&&!seen.has(a.padre)&&map[a.padre])visit(a.padre,g);seen.add(id);out.push(a);list.filter(x=>x.padre===id).forEach(h=>visit(h.id,new Set(g)));};
list.filter(a=>a.padre==null||!map[a.padre]).forEach(r=>visit(r.id));list.forEach(a=>{if(!seen.has(a.id)){seen.add(a.id);out.push(a);}});return out;}
function computeCPM(){
  const empty={rows:[],critical:[],duration:0,start:null,end:null},acts=DATA.edt;
  if(!acts||!acts.length)return empty;
  try{
    const map={};acts.forEach(a=>map[a.id]=a);const real=acts.filter(a=>(+a.duracion||0)>0),memo={};
    if(!real.length)return{rows:acts.map(a=>Object.assign({},a,{nivel:edtLevel(a.id,memo),fechaInicio:"",fechaFin:"",holgura:0,isCritical:false,durCalc:0,fase:true})),critical:[],duration:0,start:null,end:null};
    const base=DATA.ficha.fechaInicio||today();const starts=real.filter(a=>!(a.dependencias||[]).length);let min=null;
    (starts.length?starts:real).forEach(a=>{const d=nextWork(pDate(a.fechaInicioManual||base));if(!min||d<min)min=d;});
    if(!min)min=nextWork(pDate(base));
    const early={},done=new Set(),stk=new Set();
    const fwd=id=>{if(done.has(id)&&early[id])return early[id];if(stk.has(id))return{es:min,ef:min};stk.add(id);
      const a=map[id];if(!a){stk.delete(id);return{es:min,ef:min};}
      const deps=(a.dependencias||[]).filter(d=>map[d]&&(+map[d].duracion||0)>0);let es;
      if(!deps.length)es=nextWork(pDate(a.fechaInicioManual||fDate(min)));
      else{let mx=null;deps.forEach(d=>{const r=fwd(d);if(r&&(!mx||r.ef>mx))mx=r.ef;});
        if(mx){es=new Date(mx);es.setDate(es.getDate()+1);es=nextWork(es);}else es=new Date(min);}
      const ef=addWork(es,(+a.duracion||1)-1);early[id]={es,ef};done.add(id);stk.delete(id);return early[id];};
    real.forEach(a=>fwd(a.id));
    let end=null;real.forEach(a=>{const r=early[a.id];if(r&&(!end||r.ef>end))end=r.ef;});if(!end)end=new Date(min);
    const late={},back=new Set(),bs=new Set();
    const bwd=id=>{if(back.has(id)&&late[id])return late[id];if(bs.has(id))return{ls:end,lf:end};bs.add(id);
      const a=map[id];if(!a){bs.delete(id);return{ls:end,lf:end};}
      const succ=real.filter(s=>(s.dependencias||[]).includes(id));let lf;
      if(!succ.length)lf=new Date(end);
      else{let mn=null;succ.forEach(s=>{const r=bwd(s.id);if(!r)return;const p=prevWork(new Date(r.ls.getTime()-864e5));if(!mn||p<mn)mn=p;});lf=mn||new Date(end);}
      const ls=subWork(lf,(+a.duracion||1)-1);late[id]={ls,lf};back.add(id);bs.delete(id);return late[id];};
    real.forEach(a=>bwd(a.id));
    const rows=acts.map(a=>{const nivel=edtLevel(a.id,memo);
      if((+a.duracion||0)===0)return Object.assign({},a,{nivel,fechaInicio:"",fechaFin:"",holgura:0,isCritical:false,durCalc:0,fase:true});
      const e=early[a.id]||{es:min,ef:min},l=late[a.id]||{ls:end,lf:end};const h=Math.round((l.lf-e.ef)/864e5);
      return Object.assign({},a,{nivel,fechaInicio:fDate(e.es),fechaFin:fDate(e.ef),holgura:h,isCritical:h<=0,durCalc:+a.duracion,fase:false});});
    const rm={};rows.forEach(r=>rm[r.id]=r);
    const phase=(id,g)=>{g=g||new Set();if(g.has(id))return;g.add(id);const kids=rows.filter(r=>r.padre===id);if(!kids.length)return;
      let mn=null,mx=null;kids.forEach(k=>{if(k.fase)phase(k.id,g);
        if(k.fechaInicio){const d=pDate(k.fechaInicio);if(!mn||d<mn)mn=d;}if(k.fechaFin){const d=pDate(k.fechaFin);if(!mx||d>mx)mx=d;}});
      const f=rm[id];if(f&&mn&&mx){f.fechaInicio=fDate(mn);f.fechaFin=fDate(mx);f.durCalc=Math.round((mx-mn)/864e5)+1;
        const lf=kids.filter(k=>!k.fase);if(lf.length){f.holgura=Math.min.apply(null,lf.map(k=>k.holgura||0));f.isCritical=f.holgura<=0;}}};
    rows.filter(r=>r.fase).forEach(f=>phase(f.id));
    return{rows,critical:rows.filter(r=>r.isCritical&&!r.fase),duration:Math.round((end-min)/864e5)+1,start:min,end};
  }catch(e){console.error("CPM:",e);return empty;}
}
function networkModel(){
  const c=computeCPM(),list=c.rows.filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0&&a.fechaInicio);
  const lv={},map={};list.forEach(a=>{map[a.id]=a;lv[a.id]=0;});
  let ch=true,it=0;while(ch&&it<200){ch=false;it++;list.forEach(a=>(a.dependencias||[]).forEach(d=>{if(map[d]&&lv[d]+1>lv[a.id]){lv[a.id]=lv[d]+1;ch=true;}}));}
  const groups={};list.forEach(a=>{(groups[lv[a.id]]=groups[lv[a.id]]||[]).push(a);});
  Object.keys(groups).forEach(k=>groups[k].sort((a,b)=>pDate(a.fechaInicio)-pDate(b.fechaInicio)||a.id-b.id));
  return{cpm:c,list,lv,groups,map,levels:Object.keys(groups).length};
}

/* ═════ EVM / DASHBOARD ═════ */
function evm(){const l=DATA.curvaS[DATA.curvaS.length-1]||{pv:0,ev:0,ac:0};const BAC=+DATA.ficha.presupuesto||0,PV=+l.pv||0,EV=+l.ev||0,AC=+l.ac||0;
const SPI=PV?EV/PV:0,CPI=AC?EV/AC:0,EAC=CPI?BAC/CPI:BAC;
return{BAC,PV,EV,AC,SPI,CPI,EAC,ETC:EAC-AC,VAC:BAC-EAC,SV:EV-PV,CV:EV-AC,TCPI:(BAC-AC)!==0?(BAC-EV)/(BAC-AC):0,mes:l.mes||"—"};}
function budgetTotals(){return{eje:DATA.partidas.reduce((s,p)=>s+(+p.ejecutado||0),0),com:DATA.partidas.reduce((s,p)=>s+(+p.comprometido||0),0),tot:DATA.partidas.reduce((s,p)=>s+(+p.presupuesto||0),0)};}
function alertsList(){const t=today(),out=[];
DATA.hitos.forEach(h=>{if(h.avance>=100||!h.fechaPlan)return;const d=dBetween(t,h.fechaPlan);
if(d>=0&&d<=30)out.push({t:"warn",i:"⏰",ti:"Hito próximo: "+h.nombre,d:"Fecha "+fmtD(h.fechaPlan)+" · avance "+h.avance+"%",m:"Faltan "+d+" d",p:30-d});
else if(d<0)out.push({t:"bad",i:"🚨",ti:"Hito VENCIDO: "+h.nombre,d:"Fecha "+fmtD(h.fechaPlan)+" · avance "+h.avance+"%",m:"Atraso "+Math.abs(d)+" d",p:1000-d});});
DATA.riesgos.forEach(r=>{if(r.activo===false)return;const s=r.prob*r.imp;if(s>=9)out.push({t:"bad",i:"⚠️",ti:"Riesgo "+(s>=15?"CRÍTICO":"ALTO")+" R-"+pad(r.id)+": "+r.riesgo,d:r.categoria+" · P"+r.prob+" × I"+r.imp,m:r.responsable,p:500+s});});
DATA.partidas.forEach(p=>{const pc=p.presupuesto?p.ejecutado/p.presupuesto*100:0;if(pc>=90&&p.ejecutado<p.presupuesto)out.push({t:"info",i:"💰",ti:"Partida por agotarse: "+p.nombre,d:money(p.ejecutado)+" de "+money(p.presupuesto),m:"Saldo "+money(p.presupuesto-p.ejecutado),p:100+pc});});
return out.sort((a,b)=>b.p-a.p);}
function kpi(c,l,v,d,dc,ic){return'<div class="kpi '+c+'"><div class="lbl">'+l+'</div><div class="val">'+v+'</div><div class="dlt '+(dc||"")+'">'+d+'</div><div class="ic">'+ic+'</div></div>';}
function renderDashboard(){try{const f=DATA.ficha,e=evm(),tot=dBetween(f.fechaInicio,f.fechaFin),pass=dBetween(f.fechaInicio,today()),tp=tot?pass/tot*100:0,av=e.BAC?e.EV/e.BAC*100:0;
const hd=DATA.hitos.filter(h=>h.avance>=100).length,ed=DATA.entregables.filter(x=>x.estado==="Aprobado"||x.avance>=100).length;
document.getElementById("kpiGrid").innerHTML=
kpi(e.SPI>=1?"ok":e.SPI>=.9?"warn":"bad","SPI · Cronograma",e.SPI.toFixed(3),e.SPI>=1?"✓ Al día":"⚠ Retrasado",e.SPI>=1?"up":"dn","⏱")+
kpi(e.CPI>=1?"ok":e.CPI>=.9?"warn":"bad","CPI · Costo",e.CPI.toFixed(3),e.CPI>=1?"✓ Eficiente":"⚠ Sobrecosto",e.CPI>=1?"up":"dn","💰")+
kpi(av>=tp?"ok":"warn","% Avance Físico",av.toFixed(1)+"%","Tiempo: "+tp.toFixed(1)+"%","","📊")+
kpi(e.EAC<=e.BAC?"ok":"bad","EAC · Pronóstico",money(e.EAC),e.EAC<=e.BAC?"En presupuesto":"Excede presupuesto",e.EAC<=e.BAC?"up":"dn","🎯")+
kpi("info","Hitos Contractuales",DATA.hitos.length,hd+" cumplidos · "+(DATA.hitos.length-hd)+" pendientes","","🚩")+
kpi("vio","Entregables",DATA.entregables.length,ed+" aprobados · "+(DATA.entregables.length-ed)+" pendientes","","📦");
drawCurva("chCurva");drawIdx();drawBudget();renderCatProg();renderAlerts();updateBadges();}catch(e){console.error(e);}}
function updateBadges(){const s=(i,v)=>{const e=document.getElementById(i);if(e)e.textContent=v;};
s("nbHitos",DATA.hitos.length);s("nbEntreg",DATA.entregables.length);s("nbRiesgos",DATA.riesgos.filter(r=>r.activo!==false&&r.prob*r.imp>=9).length);s("nbEdt",DATA.edt.length);}
function destroy(k){if(charts[k]){try{charts[k].destroy();}catch(e){}charts[k]=null;}}
function curvaCfg(c){return{type:"line",data:{labels:DATA.curvaS.map(x=>x.mes),datasets:[
{label:"PV · Planificado",data:DATA.curvaS.map(x=>x.pv),borderColor:"#1668e3",backgroundColor:"rgba(22,104,227,.12)",tension:.35,fill:true,borderWidth:2.5,pointRadius:3},
{label:"EV · Ganado",data:DATA.curvaS.map(x=>x.ev),borderColor:"#00a86b",backgroundColor:"rgba(0,168,107,.12)",tension:.35,fill:true,borderWidth:2.5,pointRadius:3},
{label:"AC · Costo real",data:DATA.curvaS.map(x=>x.ac),borderColor:"#e08700",backgroundColor:"rgba(224,135,0,.1)",tension:.35,fill:true,borderWidth:2.5,borderDash:[6,4],pointRadius:3}]},
options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},
plugins:{legend:{position:"bottom",labels:{usePointStyle:true,padding:14,color:c.text,font:{size:11,weight:"600"}}},tooltip:{backgroundColor:"rgba(9,18,32,.94)",padding:11,cornerRadius:9,callbacks:{label:x=>" "+x.dataset.label+": "+money(x.parsed.y)}}},
scales:{y:{ticks:{callback:v=>compact(v),color:c.text,font:{size:10}},grid:{color:c.grid}},x:{ticks:{color:c.text,font:{size:10}},grid:{display:false}}}}};}
function idxBounds(){const d=DATA.curvaS.map(x=>({m:x.mes,spi:x.pv?x.ev/x.pv:0,cpi:x.ac?x.ev/x.ac:0}));
const v=d.flatMap(x=>[x.spi,x.cpi]).filter(n=>n>0);let lo=.7,hi=1.3;
if(v.length){const mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),p=Math.max(.08,(mx-mn)*.18);lo=Math.max(0,mn-p);hi=mx+p;if(lo>.94)lo=.9;if(hi<1.06)hi=1.1;lo=Math.floor(lo*10)/10;hi=Math.ceil(hi*10)/10;}
return{d,lo,hi};}
function idxCfg(c,lo,hi,d){return{type:"line",data:{labels:d.map(x=>x.m),datasets:[
{label:"SPI",data:d.map(x=>x.spi),borderColor:"#1668e3",backgroundColor:"rgba(22,104,227,.1)",tension:.4,borderWidth:3,pointRadius:4,pointBackgroundColor:"#1668e3",pointBorderColor:"#fff",pointBorderWidth:2,fill:true},
{label:"CPI",data:d.map(x=>x.cpi),borderColor:"#a855f7",backgroundColor:"rgba(168,85,247,.1)",tension:.4,borderWidth:3,pointRadius:4,pointBackgroundColor:"#a855f7",pointBorderColor:"#fff",pointBorderWidth:2,fill:true}]},
options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},
plugins:{legend:{position:"bottom",labels:{usePointStyle:true,padding:14,color:c.text,font:{size:11,weight:"600"}}},
annotation:{annotations:{ref:{type:"line",yMin:1,yMax:1,borderColor:"#00a86b",borderWidth:2,borderDash:[5,4],label:{display:true,content:"Meta 1.00",position:"end",backgroundColor:"rgba(0,168,107,.9)",color:"#fff",font:{size:9,weight:"800"},padding:{x:5,y:2},borderRadius:4}}}},
tooltip:{backgroundColor:"rgba(9,18,32,.94)",padding:11,cornerRadius:9,callbacks:{label:x=>" "+x.dataset.label+": "+x.parsed.y.toFixed(3)}}},
scales:{y:{min:lo,max:hi,ticks:{color:c.text,callback:v=>v.toFixed(2),font:{size:10}},grid:{color:c.grid}},x:{ticks:{color:c.text,font:{size:10}},grid:{display:false}}}}};}
function drawCurva(id){const el=document.getElementById(id);if(!el||typeof Chart==="undefined")return;destroy(id);charts[id]=new Chart(el,curvaCfg(themeColors()));}
function drawIdx(){const el=document.getElementById("chIdx");if(!el||typeof Chart==="undefined")return;destroy("chIdx");const b=idxBounds();charts.chIdx=new Chart(el,idxCfg(themeColors(),b.lo,b.hi,b.d));}
function drawBudget(){const el=document.getElementById("chBudget");if(!el||typeof Chart==="undefined")return;destroy("chBudget");
const c=themeColors(),t=budgetTotals(),pct=t.tot?(t.eje/t.tot*100).toFixed(1):"0.0";
const center={id:"ctr"+Math.random(),beforeDraw(ch){const{ctx,chartArea}=ch;if(!chartArea)return;ctx.save();
const cx=(chartArea.left+chartArea.right)/2,cy=(chartArea.top+chartArea.bottom)/2;ctx.textAlign="center";ctx.textBaseline="middle";
ctx.fillStyle=c.dark?"#e6eef8":"#0d1b2e";ctx.font="800 27px Inter,sans-serif";ctx.fillText(pct+"%",cx,cy-9);
ctx.fillStyle=c.dark?"#9db2cc":"#8ba0bb";ctx.font="700 10.5px Inter,sans-serif";ctx.fillText("EJECUTADO",cx,cy+14);ctx.restore();}};
charts.chBudget=new Chart(el,{type:"doughnut",data:{labels:["Ejecutado","Comprometido pendiente","Saldo libre"],
datasets:[{data:[t.eje,Math.max(0,t.com-t.eje),Math.max(0,t.tot-t.eje)],backgroundColor:["rgba(0,168,107,.92)","rgba(255,171,0,.92)",c.dark?"rgba(120,150,190,.28)":"rgba(185,200,221,.55)"],borderColor:["#047857","#d97706",c.dark?"#2f4a68":"#b9c8dd"],borderWidth:3,hoverOffset:14,borderRadius:7}]},
options:{responsive:true,maintainAspectRatio:false,cutout:"70%",layout:{padding:8},
plugins:{legend:{position:"bottom",labels:{usePointStyle:true,pointStyle:"rectRounded",padding:14,color:c.text,font:{size:11,weight:"600"},generateLabels(ch){const ds=ch.data.datasets[0];return ch.data.labels.map((l,i)=>({text:l+": "+compact(ds.data[i]),fillStyle:ds.backgroundColor[i],strokeStyle:ds.borderColor[i],lineWidth:2,pointStyle:"rectRounded",index:i}));}}},
tooltip:{backgroundColor:"rgba(9,18,32,.94)",padding:11,cornerRadius:9,callbacks:{label:x=>" "+x.label+": "+money(x.parsed)}}},animation:{duration:900}},plugins:[center]});}
function renderCatProg(){const el=document.getElementById("catProg");if(!el)return;
el.innerHTML=DATA.partidas.map(p=>{const pc=p.presupuesto?p.ejecutado/p.presupuesto*100:0,c=pc>=80?"ok":pc>=40?"warn":"bad";
return'<div style="margin-bottom:13px"><div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:5px;gap:8px"><span style="font-weight:700">'+esc(p.codigo+" "+p.nombre)+'</span><span style="color:var(--text3);font-weight:700">'+pc.toFixed(1)+'%</span></div><div class="prog"><i class="'+c+'" style="width:'+Math.min(pc,100)+'%"></i></div></div>';}).join("");}
function renderAlerts(){const el=document.getElementById("alertBox");if(!el)return;const o=alertsList();
const c=document.getElementById("alertCount");if(c)c.textContent=o.length+" alerta"+(o.length!==1?"s":"");
el.innerHTML=o.length?o.map(a=>'<div class="alert '+(a.t==="bad"?"bad":a.t==="info"?"info":"")+'"><div class="ai">'+a.i+'</div><div class="ac"><div class="at">'+esc(a.ti)+'</div><div class="ad">'+esc(a.d)+'</div></div><div class="am"><b>'+esc(a.m)+'</b></div></div>').join(""):'<div class="empty"><span class="em">✅</span><b>Sin alertas activas</b>El proyecto está bajo control</div>';}

/* ═════ FICHA ═════ */
const FIELDS=[["nombre","Nombre del proyecto","text"],["codigo","Código","text"],["cliente","Cliente","text"],["contratista","Contratista","text"],["interventor","Interventor","text"],["contrato","N° Contrato","text"],["objeto","Objeto del contrato","text",1],["ubicacion","Ubicación","text"],["ciudad","Ciudad","text"],["pais","País","text"],["fechaInicio","Fecha inicio","date"],["fechaFin","Fecha fin","date"],["plazo","Plazo (días) · auto EDT","number"],["presupuesto","Presupuesto","number"],["moneda","Moneda","select",0,["USD","EUR","COP","MXN","PEN","ARS","CLP"]],["director","Director","text"],["email","Email","email"],["telefono","Teléfono","text"],["estado","Estado","select",0,["Planificación","En ejecución","Suspendido","Terminado"]],["fase","Fase","select",0,["Diseño","Prefabricación","Construcción","Cierre"]],["descripcion","Descripción","textarea",1]];
function sr(k,v){return'<div class="stat"><span class="k">'+k+'</span><span class="v">'+v+'</span></div>';}
function renderFicha(){try{const f=DATA.ficha;let plazo=+f.plazo||0;try{const c=computeCPM();if(c.duration>0)plazo=c.duration;}catch(e){}
document.getElementById("fichaForm").innerHTML=FIELDS.map(fl=>{const k=fl[0],l=fl[1],t=fl[2],full=fl[3],op=fl[4];
let v=(k==="plazo")?plazo:(f[k]==null?"":f[k]),inp;
if(t==="select")inp='<select name="'+k+'">'+op.map(o=>'<option'+(o===v?" selected":"")+'>'+o+'</option>').join("")+'</select>';
else if(t==="textarea")inp='<textarea name="'+k+'">'+esc(v)+'</textarea>';
else inp='<input type="'+t+'" name="'+k+'" value="'+esc(v)+'">';
return'<div class="fg'+(full?" full":"")+'"><label>'+l+'</label>'+inp+(k==="plazo"?'<span class="hint">Se recalcula con el CPM del EDT</span>':"")+'</div>';}).join("");
document.getElementById("teamBox").innerHTML=DATA.equipo.length?DATA.equipo.map((e,i)=>'<div class="stat"><div class="k" style="flex-direction:column;align-items:flex-start;gap:1px"><b style="color:var(--text);font-size:13px">'+esc(e.nombre)+'</b><span style="font-size:11px;color:var(--text3)">'+esc(e.rol)+' · '+esc(e.email)+'</span></div><button class="icon-btn del" onclick="delTeam('+i+')">🗑</button></div>').join("")+'<button class="btn btn-sm" style="margin-top:11px" onclick="addTeam()">+ Agregar miembro</button>':'<div class="empty"><span class="em">👥</span><b>Sin equipo</b></div>';
const tot=dBetween(f.fechaInicio,f.fechaFin),pass=dBetween(f.fechaInicio,today()),e=evm(),av=e.BAC?e.EV/e.BAC*100:0;
document.getElementById("execBox").innerHTML=sr("Duración contractual",tot+" días")+sr("Duración EDT (CPM)","<span style='color:var(--primary)'>"+plazo+" días</span>")+sr("Actividades EDT",DATA.edt.length)+sr("Miembros del equipo",DATA.equipo.length)+sr("Tiempo transcurrido",pass+" días ("+(tot?(pass/tot*100).toFixed(1):0)+"%)")+sr("Tiempo restante",Math.max(0,tot-pass)+" días")+sr("Avance físico",av.toFixed(1)+"%")+sr("Presupuesto",money(f.presupuesto))+sr("Estado",statBadge(f.estado));}catch(e){console.error(e);}}
function saveFicha(){const f=document.getElementById("fichaForm");if(!f)return;
f.querySelectorAll("input,select,textarea").forEach(el=>{if(!el.name)return;DATA.ficha[el.name]=el.type==="number"?(el.value===""?0:+el.value):el.value;});
addLog("Ficha del proyecto actualizada");saveData(true);renderAll();toast("Ficha guardada","ok");}
function delTeam(i){if(!confirm("¿Eliminar miembro?"))return;DATA.equipo.splice(i,1);saveData(true);renderFicha();}
function addTeam(){openModal("👤 Agregar miembro",'<div class="fgrid"><div class="fg"><label>Nombre</label><input id="tN"></div><div class="fg"><label>Rol</label><input id="tR"></div><div class="fg full"><label>Email</label><input id="tE" type="email"></div></div>',()=>{const n=val("tN").trim();if(!n){toast("Nombre requerido","bad");return false;}DATA.equipo.push({nombre:n,rol:val("tR"),email:val("tE")});addLog("Miembro agregado: "+n);saveData(true);renderFicha();});}

/* ═════ HITOS ═════ */
function hitoState(h){const l=h.fechaReal?dBetween(h.fechaPlan,h.fechaReal):dBetween(h.fechaPlan,today());
if(h.avance>=100)return{st:"Cumplido",cl:"b-ok"};if(l>0)return{st:"Atrasado "+l+"d",cl:"b-bad"};if(l>-7)return{st:"En tiempo",cl:"b-warn"};return{st:"A tiempo",cl:"b-ok"};}
function renderHitos(){try{document.getElementById("hitosTbl").innerHTML=DATA.hitos.map((h,i)=>{const s=hitoState(h);
return'<tr><td><b>'+(i+1)+'</b></td><td><b>'+esc(h.nombre)+'</b></td><td>'+fmtD(h.fechaPlan)+'</td><td>'+fmtD(h.fechaReal)+'</td><td><div class="pcell"><div class="prog"><i style="width:'+h.avance+'%"></i></div><b>'+h.avance+'%</b></div></td><td><span class="badge '+s.cl+'">'+s.st+'</span></td><td style="font-size:11.5px;color:var(--text2)">'+esc(h.obs||"—")+'</td><td class="ra"><button class="icon-btn" onclick="editHito('+i+')">✏️</button><button class="icon-btn del" onclick="delHito('+i+')">🗑</button></td></tr>';}).join("")||'<tr><td colspan="8"><div class="empty"><span class="em">🚩</span><b>Sin hitos</b></div></td></tr>';}catch(e){}}
function editHito(i){const h=i!=null?DATA.hitos[i]:{nombre:"",fechaPlan:"",fechaReal:"",avance:0,obs:""};
openModal((i!=null?"✏️ Editar":"🚩 Nuevo")+" Hito",'<div class="fgrid"><div class="fg full"><label>Nombre</label><input id="hN" value="'+esc(h.nombre)+'"></div><div class="fg"><label>Fecha planeada</label><input id="hP" type="date" value="'+esc(h.fechaPlan||"")+'"></div><div class="fg"><label>Fecha real</label><input id="hR" type="date" value="'+esc(h.fechaReal||"")+'"></div><div class="fg"><label>% Avance</label><input id="hA" type="number" min="0" max="100" value="'+h.avance+'"></div><div class="fg"><label>Observaciones</label><input id="hO" value="'+esc(h.obs||"")+'"></div></div>',()=>{const n=val("hN").trim();if(!n){toast("Nombre requerido","bad");return false;}
const o={nombre:n,fechaPlan:val("hP"),fechaReal:val("hR"),avance:Math.max(0,Math.min(100,num("hA"))),obs:val("hO")};
if(i!=null)DATA.hitos[i]=o;else DATA.hitos.push(Object.assign({id:Date.now()},o));addLog("Hito guardado: "+n);saveData(true);renderAll();toast("Hito guardado","ok");});}
function delHito(i){if(!confirm("¿Eliminar hito?"))return;DATA.hitos.splice(i,1);saveData(true);renderAll();}

/* ═════ CURVA S ═════ */
function mesDate(s){const M={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,oct:9,nov:10,dic:11};
const p=String(s).toLowerCase().split(" "),m=M[(p[0]||"").slice(0,3)],y=parseInt(p[1]);return(isNaN(m)||isNaN(y))?new Date():new Date(y,m,1);}
function renderCurvaFull(){try{const el=document.getElementById("chCurvaFull");if(!el||typeof Chart==="undefined")return;destroy("chCurvaFull");
const c=themeColors(),labels=DATA.curvaS.map(x=>x.mes),show=document.getElementById("tgHitos")?document.getElementById("tgHitos").checked:true,ann={};
if(show)DATA.hitos.forEach((h,i)=>{if(!h.fechaPlan)return;const hd=pDate(h.fechaPlan);let idx=-1,best=Infinity;
labels.forEach((l,j)=>{const d=Math.abs(mesDate(l)-hd);if(d<best){best=d;idx=j;}});
if(idx>=0&&best<46*864e5)ann["h"+i]={type:"line",xMin:idx,xMax:idx,borderColor:h.avance>=100?"#00a86b":"#ff3b52",borderWidth:2,borderDash:[5,4],label:{display:true,content:"◆ "+h.nombre.slice(0,24),position:"start",backgroundColor:h.avance>=100?"rgba(0,168,107,.92)":"rgba(224,36,60,.92)",color:"#fff",font:{size:9.5,weight:"800"},padding:{x:6,y:3},borderRadius:5}};});
const cfg=curvaCfg(c);cfg.options.plugins.annotation={annotations:ann};charts.chCurvaFull=new Chart(el,cfg);
const e=evm();
document.getElementById("evmInd").innerHTML=sr("BAC",money(e.BAC))+sr("PV",money(e.PV))+sr("EV",money(e.EV))+sr("AC",money(e.AC))+sr("Período",e.mes);
document.getElementById("evmFore").innerHTML=sr("EAC",money(e.EAC))+sr("ETC",money(e.ETC))+sr("VAC","<span style='color:"+(e.VAC>=0?"var(--success)":"var(--danger)")+"'>"+money(e.VAC)+"</span>")+sr("TCPI",e.TCPI.toFixed(3));
document.getElementById("evmVar").innerHTML=sr("SV","<span style='color:"+(e.SV>=0?"var(--success)":"var(--danger)")+"'>"+money(e.SV)+"</span>")+sr("CV","<span style='color:"+(e.CV>=0?"var(--success)":"var(--danger)")+"'>"+money(e.CV)+"</span>")+sr("SPI","<span style='color:"+(e.SPI>=1?"var(--success)":"var(--danger)")+"'>"+e.SPI.toFixed(3)+"</span>")+sr("CPI","<span style='color:"+(e.CPI>=1?"var(--success)":"var(--danger)")+"'>"+e.CPI.toFixed(3)+"</span>");}catch(e){console.error(e);}}
function curvaRow(c,i){const s='style="width:100%;padding:5px;border:1px solid var(--border);border-radius:5px;background:var(--surface2);color:var(--text);font-size:12px"';
return'<tr id="cvR'+i+'"><td><input value="'+esc(c.mes)+'" data-i="'+i+'" data-f="mes" '+s+'></td><td><input type="number" value="'+c.pv+'" data-i="'+i+'" data-f="pv" '+s+'></td><td><input type="number" value="'+c.ev+'" data-i="'+i+'" data-f="ev" '+s+'></td><td><input type="number" value="'+c.ac+'" data-i="'+i+'" data-f="ac" '+s+'></td><td style="width:38px;text-align:center"><button class="icon-btn del" onclick="delCurvaRow('+i+')">🗑</button></td></tr>';}
function openCurva(){openModal("📈 Datos mensuales · Curva S",'<div class="note" style="margin-top:0;margin-bottom:11px">Valores <b>acumulados</b> por mes.</div><div class="tw"><table><thead><tr><th>Mes</th><th>PV</th><th>EV</th><th>AC</th><th></th></tr></thead><tbody id="cvBody">'+DATA.curvaS.map((c,i)=>curvaRow(c,i)).join("")+'</tbody></table></div><div style="margin-top:12px;display:flex;gap:7px;flex-wrap:wrap"><button class="btn btn-sm" onclick="addCurvaRow()">➕ Agregar mes</button><button class="btn btn-c btn-sm" onclick="exportCurvaXLSX()">📊 Descargar Excel</button><button class="btn btn-sm" onclick="document.getElementById(\'impCurva\').click()">📂 Cargar Excel</button><input type="file" id="impCurva" hidden accept=".xlsx,.xls" onchange="importCurvaXLSX(event)"></div>',()=>{const t={};
document.querySelectorAll("#cvBody input").forEach(i=>{const k=i.dataset.i,f=i.dataset.f;t[k]=t[k]||{};t[k][f]=f==="mes"?i.value:+i.value||0;});
DATA.curvaS=Object.keys(t).sort((a,b)=>a-b).map(k=>t[k]).filter(x=>x.mes);addLog("Curva S actualizada");saveData(true);renderAll();toast("Curva S guardada","ok");},true);}
function reindexCurva(){const b=document.getElementById("cvBody");if(!b)return;b.querySelectorAll("tr").forEach((tr,i)=>{tr.id="cvR"+i;tr.querySelectorAll("input").forEach(x=>x.dataset.i=i);const btn=tr.querySelector("button");if(btn)btn.setAttribute("onclick","delCurvaRow("+i+")");});}
function delCurvaRow(i){const r=document.getElementById("cvR"+i);if(r){r.remove();reindexCurva();}}
function addCurvaRow(){const b=document.getElementById("cvBody");if(!b)return;const n=b.querySelectorAll("tr").length,l=DATA.curvaS[DATA.curvaS.length-1]||{pv:0,ev:0,ac:0};b.insertAdjacentHTML("beforeend",curvaRow({mes:"Nuevo mes",pv:l.pv,ev:l.ev,ac:l.ac},n));}
function exportCurvaXLSX(){if(typeof XLSX==="undefined"){toast("XLSX no disponible","bad");return;}
try{const rows=DATA.curvaS.map(c=>({Mes:c.mes,PV:c.pv,EV:c.ev,AC:c.ac,SV:c.ev-c.pv,CV:c.ev-c.ac,SPI:c.pv?(c.ev/c.pv).toFixed(3):"",CPI:c.ac?(c.ev/c.ac).toFixed(3):""}));
const ws=XLSX.utils.json_to_sheet(rows);ws["!cols"]=[{wch:13},{wch:14},{wch:14},{wch:14},{wch:13},{wch:13},{wch:9},{wch:9}];
const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Curva S");XLSX.writeFile(wb,"CurvaS_"+DATA.ficha.codigo+"_"+today()+".xlsx");toast("Curva S exportada","ok");}catch(e){toast("Error: "+e.message,"bad");}}
function importCurvaXLSX(ev){const f=ev.target.files[0];if(!f)return;if(typeof XLSX==="undefined"){toast("XLSX no disponible","bad");return;}
const rd=new FileReader();rd.onload=e=>{try{const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array"});
const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});if(!rows.length){toast("Archivo vacío","bad");return;}
const get=(r,ks)=>{for(const k of ks){const f=Object.keys(r).find(x=>x.toLowerCase().trim()===k);if(f&&r[f]!=="")return r[f];}return"";};
const out=[];rows.forEach(r=>{const m=String(get(r,["mes"])).trim();if(!m)return;out.push({mes:m,pv:+get(r,["pv"])||0,ev:+get(r,["ev"])||0,ac:+get(r,["ac"])||0});});
if(!out.length){toast("Sin datos válidos","bad");return;}
if(confirm("Se importarán "+out.length+" meses. ¿Reemplazar los datos actuales?")){DATA.curvaS=out;addLog("Curva S importada");saveData(true);renderAll();closeModal();toast(out.length+" meses importados","ok");}}catch(err){toast("Error: "+err.message,"bad");}ev.target.value="";};rd.readAsArrayBuffer(f);}

/* ═════ COSTOS ═════ */
function renderCostos(){try{const t=budgetTotals();
document.getElementById("kPre").textContent=money(t.tot);document.getElementById("kCom").textContent=money(t.com);
document.getElementById("kEje").textContent=money(t.eje);document.getElementById("kSal").textContent=money(t.tot-t.eje);
document.getElementById("partTbl").innerHTML=DATA.partidas.map((p,i)=>{const s=p.presupuesto-p.ejecutado,pc=p.presupuesto?p.ejecutado/p.presupuesto*100:0;
return'<tr><td><b>'+esc(p.codigo)+'</b></td><td>'+esc(p.nombre)+'</td><td>'+money(p.presupuesto)+'</td><td>'+money(p.comprometido)+'</td><td>'+money(p.ejecutado)+'</td><td style="color:'+(s<0?"var(--danger)":"var(--success)")+';font-weight:700">'+money(s)+'</td><td><div class="pcell"><div class="prog"><i style="width:'+Math.min(pc,100)+'%"></i></div><b>'+pc.toFixed(0)+'%</b></div></td><td class="ra"><button class="icon-btn" onclick="editPartida('+i+')">✏️</button><button class="icon-btn del" onclick="delPartida('+i+')">🗑</button></td></tr>';}).join("");}catch(e){}}
function editPartida(i){const p=i!=null?DATA.partidas[i]:{codigo:"",nombre:"",presupuesto:0,comprometido:0,ejecutado:0};
openModal((i!=null?"✏️ Editar":"🧾 Nueva")+" Partida",'<div class="fgrid"><div class="fg"><label>Código</label><input id="pC" value="'+esc(p.codigo)+'"></div><div class="fg"><label>Nombre</label><input id="pN" value="'+esc(p.nombre)+'"></div><div class="fg"><label>Presupuesto</label><input id="pP" type="number" value="'+p.presupuesto+'"></div><div class="fg"><label>Comprometido</label><input id="pM" type="number" value="'+p.comprometido+'"></div><div class="fg"><label>Ejecutado</label><input id="pE" type="number" value="'+p.ejecutado+'"></div></div>',()=>{const n=val("pN").trim();if(!n){toast("Nombre requerido","bad");return false;}
const o={codigo:val("pC"),nombre:n,presupuesto:num("pP"),comprometido:num("pM"),ejecutado:num("pE")};
if(i!=null)DATA.partidas[i]=o;else DATA.partidas.push(o);addLog("Partida guardada: "+n);saveData(true);renderAll();toast("Partida guardada","ok");});}
function delPartida(i){if(!confirm("¿Eliminar partida?"))return;DATA.partidas.splice(i,1);saveData(true);renderAll();}

/* ═════ CRONOGRAMA ═════ */
function renderCronograma(){const box=document.getElementById("ganttBox");
try{if(!DATA.actividades.length){box.innerHTML='<div class="empty"><span class="em">📅</span><b>Sin actividades</b></div>';document.getElementById("actTbl").innerHTML="";return;}
const ds=[];DATA.actividades.forEach(a=>{ds.push(pDate(a.inicio).getTime(),pDate(a.fin).getTime());});
const min=new Date(Math.min.apply(null,ds)),max=new Date(Math.max.apply(null,ds));let span=(max-min)/864e5;if(!(span>0))span=1;
const axis=[];for(let i=0;i<=6;i++){const d=new Date(min);d.setDate(d.getDate()+Math.round(span*i/6));axis.push('<span>'+d.toLocaleDateString(DATA.config.fecha||"es-ES",{day:"2-digit",month:"short"})+'</span>');}
box.innerHTML='<div class="g-axis">'+axis.join("")+'</div>'+DATA.actividades.map((a,i)=>{
const s=pDate(a.inicio),e=pDate(a.fin);let l=((s-min)/864e5)/span*100,w=((e-s)/864e5)/span*100;
if(!isFinite(l))l=0;if(!isFinite(w))w=0;l=Math.max(0,Math.min(100,l));w=Math.max(2.5,Math.min(100-l,w));
const c=a.estado==="done"?"done":a.estado==="progress"?"":"late";
return'<div class="g-row" draggable="true" data-i="'+i+'"><div class="g-lbl"><span>'+esc(a.nombre)+'</span></div><div class="g-track"><div class="g-bar '+c+'" style="left:'+l.toFixed(3)+'%;width:'+w.toFixed(3)+'%" title="'+esc(a.nombre)+' · '+fmtD(a.inicio)+' → '+fmtD(a.fin)+'">'+a.avance+'%</div></div></div>';}).join("");
box.querySelectorAll(".g-row").forEach(r=>{r.addEventListener("dragstart",actDS);r.addEventListener("dragover",actDO);r.addEventListener("drop",actDP);r.addEventListener("dragend",actDE);});
document.getElementById("actTbl").innerHTML=DATA.actividades.map((a,i)=>{const d=dBetween(a.inicio,a.fin),st=a.estado==="done"?"Aprobado":a.estado==="progress"?"En curso":"Pendiente";
return'<tr draggable="true" data-i="'+i+'"><td><b>'+esc(a.nombre)+'</b></td><td>'+esc(a.responsable)+'</td><td>'+fmtD(a.inicio)+'</td><td>'+fmtD(a.fin)+'</td><td>'+d+' días</td><td><div class="pcell"><div class="prog"><i style="width:'+a.avance+'%"></i></div><b>'+a.avance+'%</b></div></td><td>'+statBadge(st)+'</td><td class="ra"><button class="icon-btn" onclick="editAct('+i+')">✏️</button><button class="icon-btn del" onclick="delAct('+i+')">🗑</button></td></tr>';}).join("");
document.querySelectorAll("#actTbl tr").forEach(r=>{r.addEventListener("dragstart",actDS);r.addEventListener("dragover",actDO);r.addEventListener("drop",actDP);r.addEventListener("dragend",actDE);});}
catch(e){if(box)box.innerHTML='<div class="empty" style="color:var(--danger)"><b>Error al graficar</b>'+esc(e.message)+'</div>';}}
function actDS(e){dragAct=+this.dataset.i;this.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",dragAct);}
function actDO(e){e.preventDefault();this.classList.add("dover");}
function actDP(e){e.preventDefault();e.stopPropagation();this.classList.remove("dover");const t=+this.dataset.i;
if(dragAct!=null&&dragAct!==t){const it=DATA.actividades.splice(dragAct,1)[0];DATA.actividades.splice(t,0,it);addLog("Actividad reordenada");saveData(true);renderCronograma();toast("Orden actualizado","ok");}}
function actDE(){this.classList.remove("dragging");document.querySelectorAll(".dover").forEach(x=>x.classList.remove("dover"));dragAct=null;}
function editAct(i){const a=i!=null?DATA.actividades[i]:{nombre:"",responsable:"",inicio:"",fin:"",avance:0,estado:"pending"};
openModal((i!=null?"✏️ Editar":"📅 Nueva")+" Actividad",'<div class="fgrid"><div class="fg full"><label>Nombre</label><input id="aN" value="'+esc(a.nombre)+'"></div><div class="fg"><label>Responsable</label><input id="aR" value="'+esc(a.responsable)+'"></div><div class="fg"><label>% Avance</label><input id="aA" type="number" min="0" max="100" value="'+a.avance+'"></div><div class="fg"><label>Inicio</label><input id="aI" type="date" value="'+esc(a.inicio)+'"></div><div class="fg"><label>Fin</label><input id="aF" type="date" value="'+esc(a.fin)+'"></div><div class="fg full"><label>Estado</label><select id="aE"><option value="pending"'+(a.estado==="pending"?" selected":"")+'>Pendiente</option><option value="progress"'+(a.estado==="progress"?" selected":"")+'>En curso</option><option value="done"'+(a.estado==="done"?" selected":"")+'>Completada</option></select></div></div>',()=>{const n=val("aN").trim();if(!n){toast("Nombre requerido","bad");return false;}
const o={nombre:n,responsable:val("aR"),inicio:val("aI"),fin:val("aF"),avance:Math.max(0,Math.min(100,num("aA"))),estado:val("aE")};
if(i!=null)DATA.actividades[i]=o;else DATA.actividades.push(Object.assign({id:Date.now()},o));addLog("Actividad guardada: "+n);saveData(true);renderAll();toast("Actividad guardada","ok");});}
function delAct(i){if(!confirm("¿Eliminar actividad?"))return;DATA.actividades.splice(i,1);saveData(true);renderCronograma();}

/* ═════ CAMBIOS ═════ */
function renderCambios(){try{document.getElementById("cambTbl").innerHTML=DATA.cambios.map((c,i)=>'<tr><td><b>'+esc(c.id)+'</b></td><td>'+esc(c.descripcion)+'</td><td><span class="badge b-info">'+esc(c.tipo)+'</span></td><td style="color:'+(c.impactoCosto>0?"var(--danger)":"var(--success)")+';font-weight:700">'+money(c.impactoCosto)+'</td><td>'+c.impactoTiempo+' días</td><td>'+statBadge(c.estado)+'</td><td>'+fmtD(c.fecha)+'</td><td class="ra"><button class="icon-btn" onclick="editCambio('+i+')">✏️</button><button class="icon-btn del" onclick="delCambio('+i+')">🗑</button></td></tr>').join("")||'<tr><td colspan="8"><div class="empty"><span class="em">🔄</span><b>Sin órdenes de cambio</b></div></td></tr>';}catch(e){}}
function editCambio(i){const c=i!=null?DATA.cambios[i]:{id:"OC-"+String(DATA.cambios.length+1).padStart(3,"0"),descripcion:"",tipo:"Alcance",impactoCosto:0,impactoTiempo:0,estado:"En revisión",fecha:today()};
openModal((i!=null?"✏️ Editar":"🔄 Nueva")+" Orden de Cambio",'<div class="fgrid"><div class="fg"><label>N° OC</label><input id="cI" value="'+esc(c.id)+'"></div><div class="fg"><label>Tipo</label><select id="cT">'+["Alcance","Técnico","Financiero","Tiempo"].map(t=>'<option'+(t===c.tipo?" selected":"")+'>'+t+'</option>').join("")+'</select></div><div class="fg full"><label>Descripción</label><textarea id="cD">'+esc(c.descripcion)+'</textarea></div><div class="fg"><label>Impacto costo</label><input id="cC" type="number" value="'+c.impactoCosto+'"></div><div class="fg"><label>Impacto tiempo (días)</label><input id="cTi" type="number" value="'+c.impactoTiempo+'"></div><div class="fg"><label>Estado</label><select id="cE">'+["En revisión","Aprobada","Rechazada"].map(s=>'<option'+(s===c.estado?" selected":"")+'>'+s+'</option>').join("")+'</select></div><div class="fg"><label>Fecha</label><input id="cF" type="date" value="'+esc(c.fecha)+'"></div></div>',()=>{const o={id:val("cI"),descripcion:val("cD"),tipo:val("cT"),impactoCosto:num("cC"),impactoTiempo:num("cTi"),estado:val("cE"),fecha:val("cF")};
if(i!=null)DATA.cambios[i]=o;else DATA.cambios.push(o);addLog("OC guardada: "+o.id);saveData(true);renderAll();toast("Orden guardada","ok");});}
function delCambio(i){if(!confirm("¿Eliminar orden de cambio?"))return;DATA.cambios.splice(i,1);saveData(true);renderCambios();}

/* ═════ RIESGOS ═════ */
function riskSeq(){const mx=DATA.riesgos.reduce((a,r)=>Math.max(a,+r.id||0),0);let s=+DATA.config.riesgoSeq||1;if(s<=mx)s=mx+1;DATA.config.riesgoSeq=s;return s;}
function riskLevel(r){const s=(+r.prob||0)*(+r.imp||0);if(s>=15)return{s,cls:"c",txt:"Crítico"};if(s>=9)return{s,cls:"h",txt:"Alto"};if(s>=4)return{s,cls:"m",txt:"Medio"};return{s,cls:"l",txt:"Bajo"};}
function setRiskFilter(f){riskFilter=f;document.querySelectorAll("[data-rf]").forEach(b=>b.classList.toggle("on",b.dataset.rf===f));renderRiesgos();}
function sortedRisks(){return DATA.riesgos.slice().sort((a,b)=>(+a.id||0)-(+b.id||0));}
function renderRiesgos(){try{const all=sortedRisks(),act=all.filter(r=>r.activo!==false),ina=all.filter(r=>r.activo===false);
const nx=document.getElementById("seqNext");if(nx)nx.textContent="R-"+pad(riskSeq());
const cs=document.getElementById("cfgSeq");if(cs)cs.textContent=riskSeq();
const st=(i,v)=>{const e=document.getElementById(i);if(e)e.textContent=v;};st("nAct",act.length);st("nInact",ina.length);st("nAll",all.length);
const m=document.getElementById("matrix");
if(m){let h='<div class="mx lbl"></div>';for(let i=1;i<=5;i++)h+='<div class="mx lbl">I'+i+'</div>';
for(let p=5;p>=1;p--){h+='<div class="mx lbl">P'+p+'</div>';
for(let i=1;i<=5;i++){const s=p*i,lv=s>=15?5:s>=9?4:s>=6?3:s>=4?2:1,cell=all.filter(r=>+r.prob===p&&+r.imp===i);
h+='<div class="mx lv'+lv+(cell.length?" has":"")+'"><span class="score">'+s+'</span>'+cell.map(r=>'<span class="mx-id '+(r.activo===false?"i":"a")+'" title="R-'+pad(r.id)+' · '+esc(r.riesgo)+'" onclick="editRiesgo('+r.id+')">'+r.id+'</span>').join("")+'</div>';}}
m.innerHTML=h;}
const cnt=k=>act.filter(r=>riskLevel(r).cls===k).length;
const rs=document.getElementById("riskStats");
if(rs)rs.innerHTML='<div class="rs crit"><div class="n">'+cnt("c")+'</div><div class="l">Críticos</div></div><div class="rs high"><div class="n">'+cnt("h")+'</div><div class="l">Altos</div></div><div class="rs med"><div class="n">'+cnt("m")+'</div><div class="l">Medios</div></div><div class="rs low"><div class="n">'+cnt("l")+'</div><div class="l">Bajos</div></div>';
const ex=document.getElementById("riskExpo");if(ex)ex.textContent=act.reduce((s,r)=>s+r.prob*r.imp,0)+" pts";
const xt=document.getElementById("riskExtra");if(xt)xt.innerHTML=sr("Total registrados",all.length)+sr("Activos","<span style='color:var(--success)'>"+act.length+"</span>")+sr("Inactivos",ina.length)+sr("IDs retirados",Math.max(0,(riskSeq()-1)-all.length));
const q=(document.getElementById("riskQ")?document.getElementById("riskQ").value:"").toLowerCase().trim();
let list=all;if(riskFilter==="activos")list=list.filter(r=>r.activo!==false);if(riskFilter==="inactivos")list=list.filter(r=>r.activo===false);
if(q)list=list.filter(r=>[r.riesgo,r.categoria,r.responsable,r.estrategia,r.causaRaiz,r.planMejora,"r-"+pad(r.id)].join(" ").toLowerCase().includes(q));
const tb=document.getElementById("riskTbl");if(!tb)return;
if(!list.length){tb.innerHTML='<tr><td colspan="11"><div class="empty"><span class="em">🛡️</span><b>Sin riesgos para este filtro</b></div></td></tr>';return;}
tb.innerHTML=list.map(r=>{const L=riskLevel(r),on=r.activo!==false;
return'<tr class="'+(on?"":"r-off ")+(L.cls==="c"?"r-crit":L.cls==="h"?"r-high":"")+'"><td><label class="rtoggle"><span class="sw sm"><input type="checkbox" '+(on?"checked":"")+' onchange="toggleRiesgo('+r.id+')"><i></i></span><span class="st '+(on?"a":"i")+'">'+(on?"Activo":"Inactivo")+'</span></label></td><td><span class="rid">R-'+pad(r.id)+'</span></td><td class="risk-name">'+esc(r.riesgo)+'</td><td><span class="badge b-gray">'+esc(r.categoria)+'</span></td><td><div class="pi-cell"><span class="pi-b">'+r.prob+'</span><span style="color:var(--text3);font-size:10px">×</span><span class="pi-b">'+r.imp+'</span></div></td><td><span class="score-pill '+L.cls+'">'+L.s+'</span></td><td><span class="lvl-pill '+L.cls+'">'+L.txt+'</span></td><td><span class="badge b-pri">'+esc(r.estrategia)+'</span></td><td class="rcell"><span class="rl">Causa raíz</span><span class="rt">'+esc(r.causaRaiz||"—")+'</span><span class="rl">Plan de mejora</span><span class="rt">'+esc(r.planMejora||"—")+'</span></td><td style="font-size:11.5px">'+esc(r.responsable||"—")+'</td><td class="ra"><button class="icon-btn" onclick="editRiesgo('+r.id+')">✏️</button><button class="icon-btn del" onclick="delRiesgo('+r.id+')">🗑</button></td></tr>';}).join("");
updateBadges();}catch(e){console.error(e);}}
function toggleRiesgo(id){const r=DATA.riesgos.find(x=>x.id===id);if(!r)return;r.activo=!(r.activo!==false);addLog("Riesgo R-"+pad(id)+" → "+(r.activo?"ACTIVO":"INACTIVO"));saveData(true);renderRiesgos();renderDashboard();toast("Riesgo actualizado","ok");}
function toggleAllRiesgos(){const on=DATA.riesgos.every(r=>r.activo!==false);DATA.riesgos.forEach(r=>r.activo=!on);addLog("Riesgos "+(on?"desactivados":"activados"));saveData(true);renderRiesgos();renderDashboard();toast("Riesgos "+(on?"desactivados":"activados"),"ok");}
function previewRisk(){const p=Math.max(1,Math.min(5,num("rP")||3)),i=Math.max(1,Math.min(5,num("rI")||3)),L=riskLevel({prob:p,imp:i});
const el=document.getElementById("rPrev");if(el)el.innerHTML='<span class="score-pill '+L.cls+'">'+L.s+'</span><span class="lvl-pill '+L.cls+'">'+L.txt+'</span><span style="font-size:11px;color:var(--text3);font-weight:600">P × I</span>';}
function editRiesgo(id){const ex=id!=null?DATA.riesgos.find(x=>x.id===id):null,nid=ex?ex.id:riskSeq();
const r=ex||{id:nid,riesgo:"",categoria:"Técnico",prob:3,imp:3,estrategia:"Mitigar",responsable:"",causaRaiz:"",planMejora:"",activo:true},L=riskLevel(r);
openModal((ex?"✏️ Editar Riesgo":"🛡️ Nuevo Riesgo")+' <span class="rid" style="margin-left:6px">R-'+pad(nid)+'</span>',
(ex?"":'<div class="note" style="margin-top:0;margin-bottom:13px">🔢 Consecutivo <b>R-'+pad(nid)+'</b>: único, no se reutiliza aunque se eliminen otros riesgos.</div>')+
'<div class="fgrid"><div class="fg full"><label>Descripción del riesgo</label><textarea id="rD">'+esc(r.riesgo)+'</textarea></div><div class="fg"><label>Categoría</label><select id="rC">'+["Técnico","Financiero","Ambiental","Suministros","RRHH","Legal","Calidad","Equipos","Seguridad"].map(c=>'<option'+(c===r.categoria?" selected":"")+'>'+c+'</option>').join("")+'</select></div><div class="fg"><label>Estrategia</label><select id="rE">'+["Evitar","Mitigar","Transferir","Aceptar"].map(c=>'<option'+(c===r.estrategia?" selected":"")+'>'+c+'</option>').join("")+'</select></div><div class="fg"><label>Probabilidad (1–5)</label><input id="rP" type="number" min="1" max="5" value="'+r.prob+'" oninput="previewRisk()"></div><div class="fg"><label>Impacto (1–5)</label><input id="rI" type="number" min="1" max="5" value="'+r.imp+'" oninput="previewRisk()"></div><div class="fg full"><label>Nivel calculado</label><div id="rPrev" style="display:flex;align-items:center;gap:10px;padding:9px 12px;background:var(--surface2);border-radius:8px;border:1px solid var(--border)"><span class="score-pill '+L.cls+'">'+L.s+'</span><span class="lvl-pill '+L.cls+'">'+L.txt+'</span><span style="font-size:11px;color:var(--text3);font-weight:600">P × I</span></div></div><div class="fg full"><label>Responsable</label><input id="rR" value="'+esc(r.responsable)+'" list="respList"><datalist id="respList">'+DATA.equipo.map(e=>'<option>'+esc(e.nombre)+'</option>').join("")+'</datalist></div><div class="fg full"><label>🔍 Causa raíz</label><textarea id="rCa">'+esc(r.causaRaiz)+'</textarea></div><div class="fg full"><label>📋 Plan de mejora</label><textarea id="rPl">'+esc(r.planMejora)+'</textarea></div><div class="fg full"><label>Estado</label><div style="display:flex;align-items:center;gap:12px;padding:11px 13px;background:var(--surface2);border-radius:8px;border:1px solid var(--border)"><span class="sw"><input type="checkbox" id="rA" '+(r.activo===false?"":"checked")+'><i></i></span><div><div style="font-weight:700;font-size:12.5px">Riesgo activo</div><div style="font-size:10.5px;color:var(--text3)">Los inactivos no suman exposición ni generan alertas</div></div></div></div></div>',
()=>{const d=val("rD").trim();if(!d){toast("Descripción requerida","bad");return false;}
const p=Math.max(1,Math.min(5,num("rP")||3)),i=Math.max(1,Math.min(5,num("rI")||3));
const o={id:nid,riesgo:d,categoria:val("rC"),prob:p,imp:i,estrategia:val("rE"),responsable:val("rR"),causaRaiz:val("rCa"),planMejora:val("rPl"),activo:document.getElementById("rA").checked};
if(ex){const k=DATA.riesgos.findIndex(x=>x.id===id);if(k>=0)DATA.riesgos[k]=o;}else{DATA.riesgos.push(o);DATA.config.riesgoSeq=nid+1;}
addLog("Riesgo R-"+pad(nid)+" guardado");saveData(true);renderAll();toast("Riesgo R-"+pad(nid)+" guardado","ok");},true);}
function delRiesgo(id){const r=DATA.riesgos.find(x=>x.id===id);if(!r)return;
if(!confirm("¿Eliminar el riesgo R-"+pad(id)+"?\n\nEl número se retira de la serie: el próximo continuará en R-"+pad(riskSeq())+"."))return;
DATA.riesgos=DATA.riesgos.filter(x=>x.id!==id);riskSeq();addLog("Riesgo R-"+pad(id)+" eliminado");saveData(true);renderAll();toast("Riesgo eliminado · serie preservada","ok");}
function exportRiesgosXLSX(){if(typeof XLSX==="undefined"){toast("XLSX no disponible","bad");return;}
try{const rows=sortedRisks().map(r=>{const L=riskLevel(r);return{ID:"R-"+pad(r.id),Riesgo:r.riesgo,Categoría:r.categoria,Probabilidad:r.prob,Impacto:r.imp,Score:L.s,Nivel:L.txt,Estrategia:r.estrategia,Responsable:r.responsable,"Causa raíz":r.causaRaiz,"Plan de mejora":r.planMejora,Estado:r.activo===false?"Inactivo":"Activo"};});
const ws=XLSX.utils.json_to_sheet(rows);ws["!cols"]=[{wch:8},{wch:38},{wch:14},{wch:12},{wch:9},{wch:8},{wch:10},{wch:12},{wch:20},{wch:38},{wch:38},{wch:10}];
const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Riesgos");
const meta=XLSX.utils.aoa_to_sheet([["SERIE DE IDs"],["Próximo ID","R-"+pad(riskSeq())],["Registrados",DATA.riesgos.length],["IDs retirados",Math.max(0,(riskSeq()-1)-DATA.riesgos.length)]]);meta["!cols"]=[{wch:24},{wch:40}];
XLSX.utils.book_append_sheet(wb,meta,"Serie");XLSX.writeFile(wb,"Riesgos_"+DATA.ficha.codigo+"_"+today()+".xlsx");addLog("Riesgos exportados");saveData(true);toast("Riesgos exportados","ok");}catch(e){toast("Error: "+e.message,"bad");}}

/* ═════ EDT ═════ */
function renderEdt(){try{const tg=document.getElementById("tgWeekend");if(tg)tg.checked=!!DATA.config.weekend;
const tc=document.getElementById("tgCrit");if(tc)tc.checked=!!showCrit;updateFestCount();
const c=computeCPM(),rows=hierSort(c.rows),nA=DATA.edt.filter(a=>(+a.duracion||0)>0).length,nF=DATA.edt.filter(a=>(+a.duracion||0)===0).length;
document.getElementById("cpmSum").innerHTML='<div class="cpm"><div class="l">Fases / Actividades</div><div class="v">'+nF+" / "+nA+'</div></div><div class="cpm crit"><div class="l">Actividades críticas</div><div class="v">'+c.critical.length+'</div></div><div class="cpm"><div class="l">Duración ('+(DATA.config.weekend?"Calendario":"Hábiles")+')</div><div class="v">'+c.duration+' d</div></div><div class="cpm"><div class="l">Inicio → Fin</div><div class="v" style="font-size:12.5px">'+(c.start?fmtD(fDate(c.start)):"—")+' → '+(c.end?fmtD(fDate(c.end)):"—")+'</div></div>';
const tb=document.getElementById("edtTbl");
if(!rows.length){tb.innerHTML='<tr><td colspan="11"><div class="empty"><span class="em">🗂️</span><b>Sin actividades EDT</b></div></td></tr>';}
else tb.innerHTML=rows.map(a=>{const dur=a.durCalc!=null?a.durCalc:(+a.duracion||0),hol=a.fase?"—":a.holgura+"d",hc=(!a.fase&&a.holgura<=0)?"var(--danger)":"var(--text)",ind=a.nivel>0?"— ".repeat(a.nivel):"";
return'<tr class="'+(a.nivel===0?"lv0 ":"")+(a.isCritical?"crit-row":"")+'"><td><span class="hier">'+esc(ind)+'</span><span class="lvl-tag">L'+a.nivel+'</span></td><td><b>'+esc(a.codigo||"—")+'</b></td><td>'+esc(a.nombre)+(a.isCritical?' <span class="badge b-crit">CRÍTICA</span>':"")+'</td><td>'+((a.responsables||[]).map(r=>'<span class="resp">'+esc(r)+'</span>').join("")||"—")+'</td><td>'+dur+' d'+(a.fase?' <span class="auto-tag">auto</span>':"")+'</td><td>'+((a.dependencias||[]).map(d=>'<span class="dep">#'+d+'</span>').join("")||"—")+'</td><td>'+(a.fechaInicio?fmtD(a.fechaInicio):"—")+'</td><td>'+(a.fechaFin?fmtD(a.fechaFin):"—")+'</td><td style="color:'+hc+';font-weight:'+(a.isCritical?800:500)+'">'+hol+'</td><td>'+(a.isCritical?'<span class="badge b-crit">CRÍTICA</span>':'<span class="badge b-gray">Normal</span>')+'</td><td class="ra"><button class="icon-btn" onclick="editEdt('+a.id+')">✏️</button><button class="icon-btn del" onclick="delEdt('+a.id+')">🗑</button></td></tr>';}).join("");
drawGantt(rows);drawResp(rows);updateBadges();}catch(e){console.error(e);}}
function refreshEdt(n){renderEdt();requestAnimationFrame(()=>requestAnimationFrame(()=>{drawGantt();if(document.getElementById("netModal").classList.contains("on"))drawNetwork();}));if(n)toast("EDT recalculado · "+DATA.edt.length+" actividades","ok");}
function toggleCritPath(){showCrit=document.getElementById("tgCrit").checked;drawGantt();toast("Ruta crítica "+(showCrit?"visible":"oculta"),"ok");}
function roundRect(x,y,w,h,r,ctx){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();}
function paintGantt(cv,rows,W,pal,crit){
  const list=(rows||[]).filter(a=>(a.durCalc||a.duracion||0)>0&&a.fechaInicio&&a.fechaFin),ctx=cv.getContext("2d");
  if(!list.length){cv.width=W;cv.height=130;ctx.fillStyle=pal.surface;ctx.fillRect(0,0,W,130);ctx.fillStyle=pal.text;ctx.font="600 15px Inter,sans-serif";ctx.textAlign="center";ctx.fillText("Sin actividades con duración",W/2,70);return 130;}
  const RH=Math.round(W/34)+18,PT=Math.round(W/26)+22,PB=24,LW=Math.min(W*.26,300),H=PT+list.length*RH+PB;
  cv.width=W;cv.height=H;
  const sorted=list.slice().sort((a,b)=>pDate(a.fechaInicio)-pDate(b.fechaInicio)),ts=[];
  sorted.forEach(a=>ts.push(pDate(a.fechaInicio).getTime(),pDate(a.fechaFin).getTime()));
  const min=new Date(Math.min.apply(null,ts)),max=new Date(Math.max.apply(null,ts));let span=(max-min)/864e5+1;if(!(span>0))span=1;
  const cw=W-LW-24,cl=LW,fs=Math.max(10,Math.round(W/115));
  const bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,pal.surface);bg.addColorStop(1,pal.surface2);ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=pal.grid;ctx.lineWidth=1;const n=Math.min(12,Math.max(4,Math.floor(span/15)));
  for(let i=0;i<=n;i++){const x=cl+cw*i/n;ctx.beginPath();ctx.moveTo(x,PT);ctx.lineTo(x,H-PB);ctx.stroke();
  const d=new Date(min);d.setDate(d.getDate()+Math.round(span*i/n));ctx.fillStyle=pal.text;ctx.font="600 "+fs+"px Inter,sans-serif";ctx.textAlign="center";
  ctx.fillText(d.toLocaleDateString(DATA.config.fecha||"es-ES",{day:"2-digit",month:"short"}),x,PT-12);}
  const pos={};
  sorted.forEach((a,i)=>{const y=PT+i*RH,cy=y+RH/2;
  if(i%2===0){ctx.fillStyle=pal.surface2;ctx.fillRect(0,y,W,RH);}
  ctx.strokeStyle=pal.grid;ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(0,y+RH);ctx.lineTo(W,y+RH);ctx.stroke();
  ctx.fillStyle=pal.text;ctx.textAlign="left";ctx.font=(a.nivel===0?"800 ":"600 ")+(fs+1)+"px Inter,sans-serif";
  const mc=Math.floor(LW/(fs*.55)),lab="  ".repeat(a.nivel||0)+(a.codigo||"")+" "+a.nombre;
  ctx.fillText(lab.length>mc?lab.slice(0,mc-1)+"…":lab,10+(a.nivel||0)*8,cy+4);
  const off=(pDate(a.fechaInicio)-min)/864e5,dur=Math.max(1,(pDate(a.fechaFin)-pDate(a.fechaInicio))/864e5+1);
  const bx=cl+off/span*cw,bw=Math.max(7,dur/span*cw);pos[a.id]={x:bx,y:cy,w:bw,a};
  if(a.fase){ctx.save();ctx.strokeStyle="#00a86b";ctx.lineWidth=3.4;ctx.setLineDash([10,6]);ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(bx,cy);ctx.lineTo(bx+bw,cy);ctx.stroke();ctx.restore();ctx.fillStyle="#00a86b";
  [bx,bx+bw].forEach(px=>{ctx.beginPath();ctx.arc(px,cy,4.6,0,7);ctx.fill();ctx.strokeStyle=pal.surface;ctx.lineWidth=1.6;ctx.stroke();});
  if(bw>58){ctx.fillStyle="#00a86b";ctx.font="800 "+fs+"px Inter,sans-serif";ctx.textAlign="center";ctx.fillText((a.durCalc||a.duracion)+"d",bx+bw/2,cy-10);}return;}
  const isC=a.isCritical&&crit,bh=Math.min(RH-14,28),g=ctx.createLinearGradient(bx,cy-bh/2,bx+bw,cy+bh/2);
  if(isC){g.addColorStop(0,"#ff3b52");g.addColorStop(1,"#dc2626");}else{g.addColorStop(0,"#1668e3");g.addColorStop(1,"#0891b2");}
  ctx.save();ctx.shadowColor=isC?"rgba(255,59,82,.35)":"rgba(22,104,227,.3)";ctx.shadowBlur=8;ctx.shadowOffsetY=2;ctx.fillStyle=g;
  roundRect(bx,cy-bh/2,bw,bh,7,ctx);ctx.fill();ctx.restore();
  ctx.strokeStyle=isC?"#9f1239":"#0d4fa8";ctx.lineWidth=1;roundRect(bx,cy-bh/2,bw,bh,7,ctx);ctx.stroke();
  if(bw>40){ctx.fillStyle="#fff";ctx.font="800 "+fs+"px Inter,sans-serif";ctx.textAlign="center";ctx.fillText((a.durCalc||a.duracion)+"d",bx+bw/2,cy+4);}
  if(isC){ctx.fillStyle="#ff3b52";ctx.beginPath();ctx.arc(bx-9,cy,3.8,0,7);ctx.fill();ctx.strokeStyle=pal.surface;ctx.lineWidth=1.5;ctx.stroke();}});
  sorted.forEach(a=>(a.dependencias||[]).forEach(dp=>{const s=pos[dp],t=pos[a.id];if(!s||!t)return;
  const isC=a.isCritical&&s.a.isCritical&&crit,col=isC?"rgba(220,38,38,.8)":(pal.dark?"rgba(157,178,204,.5)":"rgba(74,95,122,.5)");
  const sx=s.x+s.w,sy=s.y,ex=t.x,ey=t.y,mx=sx+Math.min(24,Math.max(11,(ex-sx)/2));
  ctx.save();ctx.strokeStyle=col;ctx.lineWidth=isC?2.2:1.5;ctx.beginPath();ctx.moveTo(sx,sy);
  if(Math.abs(ey-sy)<4)ctx.lineTo(ex-9,ey);else{ctx.lineTo(mx,sy);ctx.lineTo(mx,ey);ctx.lineTo(ex-9,ey);}ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-8,ey-4);ctx.lineTo(ex-8,ey+4);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(sx,sy,3,0,7);ctx.fill();ctx.restore();}));
  ctx.strokeStyle=pal.grid;ctx.lineWidth=1;ctx.strokeRect(cl,PT,cw,H-PT-PB);return H;
}
function drawGantt(rows){try{const w=document.getElementById("gmWrap"),cv=document.getElementById("chGantt");if(!w||!cv)return;
if(!rows)rows=hierSort(computeCPM().rows);const W=w.clientWidth||w.offsetWidth||1100;w.style.height=paintGantt(cv,rows,W,themeColors(),showCrit)+"px";}catch(e){}}
function respData(rows){const list=(rows||hierSort(computeCPM().rows)).filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0),tot={},crit={};
list.forEach(a=>(a.responsables||[]).forEach(r=>{tot[r]=(tot[r]||0)+1;if(a.isCritical)crit[r]=(crit[r]||0)+1;}));
return{labels:Object.keys(tot),tot,crit,count:list.length};}
function drawResp(rows){try{const el=document.getElementById("chResp");if(!el||typeof Chart==="undefined")return;
if(respChart){try{respChart.destroy();}catch(e){}respChart=null;}const r=respData(rows);if(!r.count)return;const c=themeColors();
respChart=new Chart(el,{type:"bar",data:{labels:r.labels,datasets:[{label:"Total actividades",data:r.labels.map(l=>r.tot[l]),backgroundColor:"rgba(22,104,227,.85)",borderRadius:6},{label:"En ruta crítica",data:r.labels.map(l=>r.crit[l]||0),backgroundColor:"rgba(255,59,82,.85)",borderRadius:6}]},
options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom",labels:{color:c.text,usePointStyle:true,padding:13,font:{size:11,weight:"600"}}}},scales:{y:{beginAtZero:true,ticks:{color:c.text,stepSize:1},grid:{color:c.grid}},x:{ticks:{color:c.text},grid:{display:false}}}}});}catch(e){}}
let edtTagDraft=[];
function edtTagOptionsHTML(){const tags=Array.from(new Set((DATA.config.edtTagHistory||[]).concat(DATA.edt.flatMap(x=>x.tags||[])))).sort((a,b)=>a.localeCompare(b,"es"));return tags.map(t=>'<option value="'+esc(t)+'"></option>').join("");}
function respL(es,en,pt){const l=uiLanguageCode();return l==="en"?en:l==="pt"?pt:es;}
function respKey(n){return String(n==null?"":n).trim().replace(/\s+/g," ").toLocaleLowerCase("es");}
function responsablesList(){return Array.isArray(DATA.config.responsables)?DATA.config.responsables:[];}
function respUsage(n){const k=respKey(n);return DATA.edt.filter(a=>(a.responsables||[]).some(x=>respKey(x)===k)).length;}
function edtResponsibleOptionsHTML(){return responsablesList().map(r=>'<option value="'+esc(r.nombre)+'"></option>').join("");}
function edtResponsiblePickerHTML(sel){const chosen=new Set((sel||[]).map(respKey)),list=responsablesList();
if(!list.length)return'<div class="note" style="margin-top:0">Aún no hay responsables registrados. <a href="#" onclick="event.preventDefault();closeModal();goConfigResponsables()">Agrégalos en Configuración</a> para poder asignarlos.</div>';
return'<div id="eRPicker" class="resp-picker">'+list.map(r=>'<label class="resp-opt'+(chosen.has(respKey(r.nombre))?' on':'')+'"><input type="checkbox" value="'+esc(r.nombre)+'"'+(chosen.has(respKey(r.nombre))?' checked':'')+' onchange="this.parentNode.classList.toggle(\'on\',this.checked)"><span>'+esc(r.nombre)+'</span>'+(r.rol?'<small>'+esc(r.rol)+'</small>':'')+'</label>').join("")+'</div>';}
function edtSelectedResponsibles(){return Array.from(document.querySelectorAll('#eRPicker input[type=checkbox]:checked')).map(x=>x.value);}
function goConfigResponsables(){const n=document.querySelector('.nav-item[data-v="config"]');if(n)n.click();setTimeout(()=>{const c=document.getElementById("cfgRespCard");if(c)c.scrollIntoView({behavior:"smooth",block:"start"});const i=document.getElementById("cfgRespName");if(i)i.focus();},80);}
function renderResponsables(){const tb=document.getElementById("cfgRespTbl");if(!tb)return;const list=responsablesList();const c=document.getElementById("cfgRespCount");if(c)c.textContent=list.length;
tb.innerHTML=list.map((r,i)=>{const u=respUsage(r.nombre);return'<tr><td><b>'+esc(r.nombre)+'</b></td><td style="font-size:11.5px;color:var(--text2)">'+esc(r.rol||"—")+'</td><td><span class="badge '+(u?'b-pri':'')+'">'+u+'</span></td><td class="ra"><button class="icon-btn" title="Editar" onclick="editResponsable('+i+')">✏️</button><button class="icon-btn del" title="Eliminar" onclick="deleteResponsable('+i+')">🗑</button></td></tr>';}).join("")||'<tr><td colspan="4"><div class="empty"><span class="em">👥</span><b>Sin responsables registrados</b></div></td></tr>';}
function respChanged(){DATA=normalizeData(DATA);saveData(true);renderResponsables();refreshEdt();renderKanban();renderFicha();renderMdStats();}
function addResponsable(){const ni=document.getElementById("cfgRespName"),ri=document.getElementById("cfgRespRole");const n=(ni.value||"").trim().replace(/\s+/g," "),r=(ri.value||"").trim();if(!n){toast("Escribe el nombre del responsable","bad");ni.focus();return;}
if(responsablesList().some(x=>respKey(x.nombre)===respKey(n))){toast("Ese responsable ya está registrado","bad");ni.focus();return;}
DATA.config.responsables=responsablesList().concat([{nombre:n,rol:r}]);addLog("Responsable agregado: "+n);ni.value="";ri.value="";respChanged();ni.focus();toast("Responsable agregado","ok");}
function editResponsable(i){const r=responsablesList()[i];if(!r)return;
openModal("✏️ Editar responsable",'<div class="fgrid"><div class="fg"><label>Nombre</label><input id="respEdN" value="'+esc(r.nombre)+'"></div><div class="fg"><label>Rol / cargo</label><input id="respEdR" value="'+esc(r.rol||"")+'"></div><div class="fg full"><span class="hint">Si cambias el nombre, se actualiza en todas las actividades de la EDT donde aparece.</span></div></div>',()=>{const n=val("respEdN").trim().replace(/\s+/g," "),rol=val("respEdR").trim();if(!n){toast("Nombre requerido","bad");return false;}
const oldK=respKey(r.nombre),newK=respKey(n);if(newK!==oldK&&responsablesList().some(x=>respKey(x.nombre)===newK)){toast("Ese responsable ya está registrado","bad");return false;}
DATA.edt.forEach(a=>{a.responsables=(a.responsables||[]).map(x=>respKey(x)===oldK?n:x);});
DATA.config.edtResponsibleHistory=(DATA.config.edtResponsibleHistory||[]).map(x=>respKey(x)===oldK?n:x);
DATA.config.responsables=responsablesList().map((x,j)=>j===i?{nombre:n,rol}:x);addLog("Responsable actualizado: "+n);respChanged();toast("Responsable actualizado","ok");});}
function deleteResponsable(i){const r=responsablesList()[i];if(!r)return;const u=respUsage(r.nombre);
if(!confirm(u?respL("¿Eliminar a "+r.nombre+"? También se quitará de "+u+" actividad(es) de la EDT.","Delete "+r.nombre+"? They will also be removed from "+u+" WBS activit"+(u===1?"y":"ies")+".","Excluir "+r.nombre+"? Também será removido de "+u+" atividade(s) da EAP."):respL("¿Eliminar a "+r.nombre+" de la lista de responsables?","Remove "+r.nombre+" from the list of people in charge?","Remover "+r.nombre+" da lista de responsáveis?")))return;const k=respKey(r.nombre);
DATA.edt.forEach(a=>{a.responsables=(a.responsables||[]).filter(x=>respKey(x)!==k);});
DATA.config.edtResponsibleHistory=(DATA.config.edtResponsibleHistory||[]).filter(x=>respKey(x)!==k);
DATA.config.responsables=responsablesList().filter((x,j)=>j!==i);addLog("Responsable eliminado: "+r.nombre);respChanged();toast("Responsable eliminado","ok");}
function importTeamResponsables(){const list=responsablesList().map(x=>({nombre:x.nombre,rol:x.rol||""})),idx={};list.forEach((x,i)=>idx[respKey(x.nombre)]=i);let added=0,roles=0;
(DATA.equipo||[]).forEach(e=>{const n=String(e&&e.nombre||"").trim().replace(/\s+/g," "),r=String(e&&e.rol||"").trim();if(!n)return;const k=respKey(n);if(idx[k]==null){idx[k]=list.length;list.push({nombre:n,rol:r});added++;}else if(r&&!list[idx[k]].rol){list[idx[k]].rol=r;roles++;}});
if(!added&&!roles){toast("No hay personas nuevas en el equipo del proyecto","info");return;}
DATA.config.responsables=list;addLog("Responsables importados del equipo: "+added);respChanged();toast("Responsables agregados desde el equipo: "+added,"ok");}
function renderEdtTagDraft(){const box=document.getElementById("eTChips"),hidden=document.getElementById("eT");if(hidden)hidden.value=edtTagDraft.join(", ");if(box)box.innerHTML=edtTagDraft.map((t,i)=>'<span class="tag-chip">'+esc(t)+'<button type="button" aria-label="Quitar etiqueta" onclick="removeEdtTagDraft('+i+')">×</button></span>').join("")||'<span class="hint">Sin etiquetas seleccionadas</span>';}
function addEdtTagDraft(){const input=document.getElementById("eTInput");if(!input)return;input.value.split(/[;,]/).map(t=>t.trim()).filter(Boolean).forEach(t=>{if(!edtTagDraft.some(x=>x.toLowerCase()===t.toLowerCase()))edtTagDraft.push(t);});input.value="";renderEdtTagDraft();input.focus();}
function removeEdtTagDraft(i){edtTagDraft.splice(i,1);renderEdtTagDraft();}
function editEdt(id){const a=id!=null?DATA.edt.find(x=>x.id===id):{codigo:"",nombre:"",padre:null,responsables:[],duracion:1,dependencias:[],fechaInicioManual:"",kb:"todo",tags:[]};if(!a)return;
const others=DATA.edt.filter(x=>x.id!==id),memo={};edtTagDraft=(a.tags||[]).slice();
const html='<div class="fgrid"><div class="fg"><label>Código</label><input id="eC" value="'+esc(a.codigo||"")+'" placeholder="1.1"></div><div class="fg"><label>Duración (días)</label><input id="eD" type="number" min="0" value="'+(a.duracion||0)+'"><span class="hint">0 = fase (suma de hijos)</span></div><div class="fg full"><label>Nombre</label><input id="eN" value="'+esc(a.nombre||"")+'"></div><div class="fg full"><label>Padre (jerarquía)</label><select id="eP"><option value="">— Raíz —</option>'+others.map(x=>'<option value="'+x.id+'"'+(a.padre===x.id?" selected":"")+'>'+'— '.repeat(edtLevel(x.id,memo))+esc((x.codigo||"")+" "+x.nombre)+'</option>').join("")+'</select></div><div class="fg full"><label>Responsables</label>'+edtResponsiblePickerHTML(a.responsables)+'<span class="hint">La lista de responsables se administra en Configuración → Responsables del proyecto.</span></div><div class="fg full"><label>Dependencias (Ctrl/Cmd para varias)</label><select id="eDp" multiple size="5">'+others.filter(x=>(+x.duracion||0)>0).map(x=>'<option value="'+x.id+'"'+((a.dependencias||[]).includes(x.id)?" selected":"")+'>#'+x.id+" · "+esc((x.codigo||"")+" "+x.nombre)+'</option>').join("")+'</select></div><div class="fg full"><label>Fecha de inicio manual</label><input id="eF" type="date" value="'+esc(a.fechaInicioManual||"")+'"><span class="hint">Solo aplica si no tiene dependencias</span></div><div class="fg full"><label>🏷️ Etiquetas Kanban</label><div class="tag-editor"><div id="eTChips" class="chips"></div><div class="tag-entry"><input id="eTInput" list="edtTagOptions" placeholder="Escribe o selecciona una etiqueta…" onkeydown="if(event.key===\'Enter\'){event.preventDefault();addEdtTagDraft()}"><button type="button" class="btn btn-sm" onclick="addEdtTagDraft()">Añadir</button></div><datalist id="edtTagOptions">'+edtTagOptionsHTML()+'</datalist><input id="eT" type="hidden"><span class="hint">Las etiquetas nuevas quedarán guardadas como sugerencias para el proyecto.</span></div></div></div>';
openModal((id!=null?"✏️ Editar":"🗂️ Nueva")+" Actividad EDT",html,()=>{const n=val("eN").trim();if(!n){toast("Nombre requerido","bad");return false;}
const tags=Array.from(new Set(edtTagDraft.map(t=>String(t).trim()).filter(Boolean)));
DATA.config.edtTagHistory=Array.from(new Set((DATA.config.edtTagHistory||[]).concat(tags)));
const responsables=edtSelectedResponsibles();DATA.config.edtResponsibleHistory=Array.from(new Set((DATA.config.edtResponsibleHistory||[]).concat(responsables)));
const o={codigo:val("eC").trim(),nombre:n,padre:val("eP")===""?null:+val("eP"),responsables,duracion:Math.max(0,num("eD")),dependencias:Array.from(document.getElementById("eDp").selectedOptions).map(x=>+x.value),fechaInicioManual:val("eF"),tags};
if(id!=null){const k=DATA.edt.findIndex(x=>x.id===id);if(k>=0)DATA.edt[k]=Object.assign({},DATA.edt[k],o);}else DATA.edt.push(Object.assign({id:Date.now(),kb:"todo"},o));
DATA=normalizeData(DATA);addLog("Actividad EDT guardada: "+n);saveData(true);refreshEdt();renderKanban();renderFicha();renderMdStats();toast("Actividad EDT guardada","ok");},true);
renderEdtTagDraft();}
function delEdt(id){if(!confirm("¿Eliminar actividad EDT?"))return;const a=DATA.edt.find(x=>x.id===id);
if(a)DATA.edt.forEach(x=>{if(x.padre===id)x.padre=a.padre;x.dependencias=(x.dependencias||[]).filter(d=>d!==id);});
DATA.edt=DATA.edt.filter(x=>x.id!==id);DATA=normalizeData(DATA);addLog("Actividad EDT eliminada");saveData(true);refreshEdt();renderKanban();renderFicha();}
function exportEdtXLSX(){if(typeof XLSX==="undefined"){toast("XLSX no disponible","bad");return;}
try{const c=computeCPM(),rows=hierSort(c.rows);
const ws=XLSX.utils.json_to_sheet(rows.map(a=>({ID:a.id,Código:a.codigo||"",Nombre:a.nombre,Padre:a.padre==null?"":a.padre,Responsables:(a.responsables||[]).join(" | "),"Duración":a.durCalc!=null?a.durCalc:a.duracion,Dependencias:(a.dependencias||[]).join(" | "),FechaInicioManual:a.fechaInicioManual||"",Inicio:a.fechaInicio||"",Fin:a.fechaFin||"",Holgura:a.fase?"":a.holgura,Ruta:a.isCritical?"CRÍTICA":"Normal",EstadoKanban:a.kb||"todo",Etiquetas:(a.tags||[]).join(" | ")})));
ws["!cols"]=[{wch:7},{wch:10},{wch:40},{wch:8},{wch:28},{wch:11},{wch:16},{wch:18},{wch:12},{wch:12},{wch:9},{wch:11},{wch:14},{wch:22}];
const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"EDT");
const s=XLSX.utils.aoa_to_sheet([["RESUMEN CPM"],["Proyecto",DATA.ficha.nombre],["Actividades",DATA.edt.filter(a=>a.duracion>0).length],["Críticas",c.critical.length],["Duración (días)",c.duration],["Calendario",DATA.config.weekend?"Todos los días":"Días hábiles"]]);s["!cols"]=[{wch:24},{wch:32}];
XLSX.utils.book_append_sheet(wb,s,"Resumen");XLSX.writeFile(wb,"EDT_"+DATA.ficha.codigo+"_"+today()+".xlsx");addLog("EDT exportado");saveData(true);toast("EDT exportado","ok");}catch(e){toast("Error: "+e.message,"bad");}}
function importEdtXLSX(ev){const f=ev.target.files[0];if(!f)return;if(typeof XLSX==="undefined"){toast("XLSX no disponible","bad");return;}
const rd=new FileReader();rd.onload=e=>{try{const wb=XLSX.read(new Uint8Array(e.target.result),{type:"array",cellDates:true});
const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});if(!rows.length){toast("Archivo vacío","bad");return;}
const get=(r,ks)=>{for(const k of ks){const f=Object.keys(r).find(x=>x.toLowerCase().trim()===k);if(f&&r[f]!=="")return r[f];}return"";};
const sp=v=>String(v||"").split(/[|,]/).map(s=>s.trim()).filter(Boolean);let mx=DATA.edt.reduce((m,a)=>Math.max(m,+a.id||0),0);const out=[];
rows.forEach(r=>{const n=String(get(r,["nombre"])).trim();if(!n)return;const pv=get(r,["padre"]);let fi=get(r,["fechainiciomanual","fecha inicio manual"]);if(fi instanceof Date)fi=fDate(fi);else fi=String(fi||"").slice(0,10);
out.push({id:+get(r,["id"])||(++mx),codigo:String(get(r,["codigo","código"])),nombre:n,padre:(pv===""||pv==null)?null:+pv,responsables:sp(get(r,["responsables"])),duracion:+get(r,["duracion","duración"])||0,dependencias:sp(get(r,["dependencias"])).map(Number).filter(x=>!isNaN(x)),fechaInicioManual:fi,kb:String(get(r,["estadokanban","estado kanban"]))||"todo",tags:sp(get(r,["etiquetas"]))});});
if(!out.length){toast("Sin actividades válidas","bad");return;}
if(confirm("Se importarán "+out.length+" actividades.\nAceptar = reemplazar · Cancelar = agregar"))DATA.edt=out;else DATA.edt=DATA.edt.concat(out);
DATA=normalizeData(DATA);addLog("EDT importado: "+out.length);saveData(true);refreshEdt();renderKanban();renderFicha();toast(out.length+" actividades importadas","ok");}catch(err){toast("Error: "+err.message,"bad");}ev.target.value="";};rd.readAsArrayBuffer(f);}

/* ═════ RED EN PANTALLA ═════ */
function openNetwork(){document.getElementById("netModal").classList.add("on");setTimeout(drawNetwork,90);}
function closeNetwork(){document.getElementById("netModal").classList.remove("on");}
function drawNetwork(){try{const cv=document.getElementById("netCv"),layer=document.getElementById("netNodes"),stats=document.getElementById("netStats");
if(!cv||!layer)return;const nm=networkModel(),c=nm.cpm,list=nm.list;
if(!list.length){layer.innerHTML='<div class="empty" style="padding:40px"><span class="em">🕸️</span><b>Sin actividades</b></div>';cv.width=0;cv.height=0;stats.innerHTML="";return;}
const NW=208,NH=124,HG=86,VG=26,PAD=34,pos={};let mw=0,mh=0;
Object.keys(nm.groups).sort((a,b)=>a-b).forEach(k=>{const x=PAD+(+k)*(NW+HG);
nm.groups[k].forEach((a,i)=>{const y=PAD+i*(NH+VG);pos[a.id]={x,y,a};mw=Math.max(mw,x+NW);mh=Math.max(mh,y+NH);});});
const W=mw+PAD,H=mh+PAD;cv.width=W;cv.height=H;cv.style.width=W+"px";cv.style.height=H+"px";layer.style.width=W+"px";layer.style.height=H+"px";
stats.innerHTML='<div class="ns"><div class="l">Actividades</div><div class="v">'+list.length+'</div></div><div class="ns c"><div class="l">Ruta crítica</div><div class="v">'+c.critical.length+'</div></div><div class="ns"><div class="l">Duración</div><div class="v">'+c.duration+' d</div></div><div class="ns"><div class="l">Niveles</div><div class="v">'+nm.levels+'</div></div>';
const ctx=cv.getContext("2d");ctx.clearRect(0,0,W,H);const tc=themeColors(),base=tc.dark?"rgba(157,178,204,.55)":"rgba(74,95,122,.45)";
list.forEach(a=>{const t=pos[a.id];if(!t)return;(a.dependencias||[]).forEach(d=>{const s=pos[d];if(!s)return;
const crit=a.isCritical&&s.a.isCritical,col=crit?"rgba(255,59,82,.85)":base,sx=s.x+NW,sy=s.y+NH/2,ex=t.x,ey=t.y+NH/2,mx=(sx+ex)/2;
ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=crit?2.6:1.6;ctx.moveTo(sx,sy);ctx.bezierCurveTo(mx,sy,mx,ey,ex-9,ey);ctx.stroke();
ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex-8,ey-4.2);ctx.lineTo(ex-8,ey+4.2);ctx.closePath();ctx.fill();});});
layer.innerHTML="";
list.forEach(a=>{const p=pos[a.id];if(!p)return;const n=document.createElement("div");n.className="node"+(a.isCritical?" c":"");
n.style.left=p.x+"px";n.style.top=p.y+"px";
n.innerHTML='<div class="nh"><span class="nc">'+esc(a.codigo||"—")+'</span><span class="nb '+(a.isCritical?"c":"n")+'">'+(a.isCritical?"CRÍTICA":"NORMAL")+'</span></div><div class="nn">'+esc(a.nombre)+'</div><div class="nm"><div class="mi"><span class="ml">Duración</span><span class="mv">'+(a.durCalc||a.duracion)+' d</span></div><div class="mi"><span class="ml">Holgura</span><span class="mv" style="color:'+(a.holgura<=0?"var(--danger)":"inherit")+'">'+a.holgura+' d</span></div><div class="mi"><span class="ml">Inicio</span><span class="mv">'+fmtD(a.fechaInicio)+'</span></div><div class="mi"><span class="ml">Fin</span><span class="mv">'+fmtD(a.fechaFin)+'</span></div></div><div class="nr"><b style="font-size:8.5px;color:var(--text3);letter-spacing:.5px">RESPONSABLE(S)</b><br>'+esc((a.responsables||[]).join(", ")||"—")+'</div>';
n.onclick=()=>{closeNetwork();editEdt(a.id);};layer.appendChild(n);});}catch(e){console.error(e);}}

/* ══════════════════════════════════════════════════════════
   EXPORTACIÓN SVG DE LA RED · información completa por nodo
   ══════════════════════════════════════════════════════════ */
const SF="Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
let _mc=null;
function mText(t,f){try{if(!_mc)_mc=document.createElement("canvas").getContext("2d");_mc.font=f;return _mc.measureText(String(t)).width;}catch(e){return String(t).length*6.4;}}
function wrapSVG(txt,maxW,font,maxLines){
  const words=String(txt==null?"":txt).split(/\s+/).filter(Boolean);if(!words.length)return["—"];
  const lines=[];let cur="";
  words.forEach(w=>{const t=cur?cur+" "+w:w;
    if(mText(t,font)<=maxW){cur=t;return;}
    if(mText(w,font)>maxW){if(cur){lines.push(cur);cur="";}let ch="";
      for(const c of w){if(mText(ch+c,font)>maxW&&ch){lines.push(ch);ch=c;}else ch+=c;}cur=ch;return;}
    if(cur)lines.push(cur);cur=w;});
  if(cur)lines.push(cur);
  if(maxLines&&lines.length>maxLines){const k=lines.slice(0,maxLines);let last=k[maxLines-1];
    while(last.length>2&&mText(last+"…",font)>maxW)last=last.slice(0,-1);k[maxLines-1]=last+"…";return k;}
  return lines;
}
const xe=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
const TAGC=[["#1668e3","#fff"],["#00a86b","#fff"],["#ffab00","#2b1a00"],["#a855f7","#fff"],["#ff2d95","#fff"],["#00d4ff","#04212b"],["#a3e635","#1a2e05"],["#f97316","#fff"]];
function tagColor(t,i){let h=0;for(let j=0;j<t.length;j++)h=(h*31+t.charCodeAt(j))>>>0;return TAGC[(h+i)%TAGC.length];}
function svgNodeBody(a){
  const NW=254,P=14,IW=NW-P*2,crit=!!a.isCritical,out=[];let cy=P;
  const T=(x,y,s,o)=>{o=o||{};out.push('<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" font-size="'+(o.size||11)+'" font-weight="'+(o.weight||400)+'" fill="'+(o.fill||"#0d1b2e")+'"'+(o.anchor?' text-anchor="'+o.anchor+'"':'')+(o.ls?' letter-spacing="'+o.ls+'"':'')+'>'+xe(s)+'</text>');};
  const R=(x,y,w,h,r,f)=>out.push('<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+r+'" fill="'+f+'"/>');
  const L=(y,dash)=>out.push('<line x1="'+P+'" y1="'+y.toFixed(1)+'" x2="'+(NW-P)+'" y2="'+y.toFixed(1)+'" stroke="'+(dash?"#e6edf7":"#d6e0ee")+'" stroke-width="1"'+(dash?' stroke-dasharray="3 3"':'')+'/>');
  const code=String(a.codigo||"—"),cw=Math.min(IW*.5,mText(code,"800 12px "+SF)+18);
  R(P,cy,cw,21,6,crit?"#e0243c":"#dceafe");T(P+cw/2,cy+14.5,code,{size:12,weight:800,fill:crit?"#fff":"#0d4fa8",anchor:"middle"});
  const badge=crit?"CRÍTICA":"NORMAL",bw=mText(badge,"800 9px "+SF)+16;
  R(NW-P-bw,cy+2.5,bw,16,5,crit?"#e0243c":"#eaf0f8");T(NW-P-bw/2,cy+14,badge,{size:9,weight:800,fill:crit?"#fff":"#8ba0bb",anchor:"middle",ls:".7"});
  cy+=32;
  wrapSVG(a.nombre,IW,"700 13.5px "+SF,3).forEach(ln=>{T(P,cy+11,ln,{size:13.5,weight:700});cy+=17;});
  cy+=9;L(cy);cy+=11;
  const metas=[["DURACIÓN",(a.durCalc!=null?a.durCalc:a.duracion)+" días","#132743"],["HOLGURA",(a.holgura!=null?a.holgura:0)+" días",a.holgura<=0?"#e0243c":"#132743"],["INICIO",fmtD(a.fechaInicio),"#132743"],["FIN",fmtD(a.fechaFin),"#132743"]];
  metas.forEach((m,i)=>{const mx=P+(i%2)*(IW/2),my=cy+Math.floor(i/2)*31;
    T(mx,my+8,m[0],{size:8,weight:800,fill:"#8ba0bb",ls:".8"});T(mx,my+22,m[1],{size:11.5,weight:700,fill:m[2]});});
  cy+=66;L(cy);cy+=11;
  T(P,cy+8,"RESPONSABLE(S)",{size:8,weight:800,fill:"#8ba0bb",ls:".8"});cy+=13;
  wrapSVG((a.responsables||[]).join(", ")||"Sin asignar",IW,"500 11px "+SF,2).forEach(ln=>{T(P,cy+9,ln,{size:11,weight:500,fill:"#4a5f7a"});cy+=14;});
  cy+=6;
  const deps=a.dependencias||[];
  T(P,cy+8,"DEPENDENCIAS",{size:8,weight:800,fill:"#8ba0bb",ls:".8"});cy+=13;
  wrapSVG(deps.length?deps.map(d=>"#"+d).join("  "):"Ninguna (inicio)",IW,"700 10.5px "+SF,1).forEach(ln=>{T(P,cy+9,ln,{size:10.5,weight:700,fill:deps.length?"#1668e3":"#8ba0bb"});cy+=13;});
  cy+=6;
  const tags=a.tags||[];
  if(tags.length){T(P,cy+8,"ETIQUETAS",{size:8,weight:800,fill:"#8ba0bb",ls:".8"});cy+=13;
    let tx=P,rows=1;
    tags.forEach((t,i)=>{const lab=String(t).toUpperCase(),tw=mText(lab,"800 8.5px "+SF)+14;
      if(tx+tw>NW-P){tx=P;cy+=17;rows++;}if(rows>2)return;
      const cc=tagColor(String(t),i);R(tx,cy,tw,15,7.5,cc[0]);T(tx+tw/2,cy+10.5,lab,{size:8.5,weight:800,fill:cc[1],anchor:"middle",ls:".4"});tx+=tw+5;});
    cy+=22;}
  L(cy,true);cy+=12;
  T(P,cy+8,"Nivel L"+a.nivel+"  ·  ID "+a.id,{size:9.5,weight:700,fill:"#8ba0bb"});
  const kb=KB_NAMES[a.kb||"todo"],kw=mText(kb,"800 8.5px "+SF)+14;
  const kf=a.kb==="done"?"#d4f7e7":a.kb==="inprogress"?"#dceafe":a.kb==="review"?"#fdf0d5":"#eaf0f8";
  const kt=a.kb==="done"?"#00a86b":a.kb==="inprogress"?"#0d4fa8":a.kb==="review"?"#e08700":"#8ba0bb";
  R(NW-P-kw,cy-2,kw,15,7.5,kf);T(NW-P-kw/2,cy+8.5,kb,{size:8.5,weight:800,fill:kt,anchor:"middle"});
  cy+=16;
  return{h:cy+P,body:out.join("")};
}
function buildNetworkSVG(){
  const nm=networkModel(),c=nm.cpm,list=nm.list;if(!list.length)return null;
  const NW=254,HG=104,VG=30,PAD=44,HEAD=126,LEG=104,bodies={},hs={},pos={};
  list.forEach(a=>{const r=svgNodeBody(a);bodies[a.id]=r.body;hs[a.id]=r.h;});
  const keys=Object.keys(nm.groups).sort((a,b)=>a-b);let colMax=0;
  keys.forEach(k=>{const x=PAD+(+k)*(NW+HG);let y=HEAD+34;
    nm.groups[k].forEach(a=>{pos[a.id]={x,y,h:hs[a.id],a};y+=hs[a.id]+VG;});colMax=Math.max(colMax,y-VG);});
  const cols=keys.length,W=Math.max(1000,PAD*2+cols*NW+(cols-1)*HG),H=Math.max(colMax+LEG+PAD,HEAD+340),f=DATA.ficha,S=[];
  S.push('<?xml version="1.0" encoding="UTF-8"?>');
  S.push('<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" font-family="'+xe(SF)+'">');
  S.push('<title>Diagrama de Red EDT · '+xe(f.nombre)+'</title><desc>Red CPM con ruta crítica, duraciones, holguras, fechas, responsables, etiquetas y dependencias. Proyecto '+xe(f.codigo)+'.</desc>');
  S.push('<defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#e4ebf5" stroke-width="1"/></pattern>'+
  '<linearGradient id="hdr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1b2e"/><stop offset=".55" stop-color="#132743"/><stop offset="1" stop-color="#1b3557"/></linearGradient>'+
  '<linearGradient id="acc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#00d4ff"/><stop offset=".5" stop-color="#1668e3"/><stop offset="1" stop-color="#a855f7"/></linearGradient>'+
  '<linearGradient id="nN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f6f9fd"/></linearGradient>'+
  '<linearGradient id="nC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#fdeff1"/></linearGradient>'+
  '<marker id="arw" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#8ba0bb"/></marker>'+
  '<marker id="arwC" viewBox="0 0 10 10" refX="9.2" refY="5" markerWidth="7.4" markerHeight="7.4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#e0243c"/></marker>'+
  '<filter id="sh" x="-25%" y="-25%" width="150%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0d1b2e" flood-opacity="0.12"/></filter></defs>');
  S.push('<rect width="'+W+'" height="'+H+'" fill="#f4f8fd"/><rect y="'+HEAD+'" width="'+W+'" height="'+(H-HEAD)+'" fill="url(#grid)"/>');
  S.push('<rect width="'+W+'" height="'+HEAD+'" fill="url(#hdr)"/><rect y="'+HEAD+'" width="'+W+'" height="3" fill="url(#acc)"/>');
  S.push('<text x="'+PAD+'" y="34" font-size="11" font-weight="800" fill="#00d4ff" letter-spacing="2.4">PROJECTHUB ULTIMATE · CAQJ</text>');
  S.push('<text x="'+PAD+'" y="66" font-size="27" font-weight="800" fill="#ffffff">Diagrama de Red · EDT</text>');
  S.push('<text x="'+PAD+'" y="90" font-size="13.5" font-weight="600" fill="#9dc4e8">'+xe(f.nombre)+'  ·  '+xe(f.codigo)+'</text>');
  S.push('<text x="'+PAD+'" y="110" font-size="10.5" fill="#7fa5cc">Método CPM · calendario '+(DATA.config.weekend?"completo":"de días hábiles")+' · generado '+xe(new Date().toLocaleString(DATA.config.fecha||"es-ES"))+'</text>');
  let cxr=W-PAD;
  [["Niveles",nm.levels,"#a855f7"],["Duración",c.duration+" d","#00e08a"],["Ruta crítica",c.critical.length,"#ff617a"],["Actividades",list.length,"#00d4ff"]].forEach(ch=>{
    const lab=String(ch[0]).toUpperCase(),wb=Math.max(98,mText(lab,"800 8.5px "+SF)+26);cxr-=wb+10;
    S.push('<rect x="'+cxr+'" y="34" width="'+wb+'" height="58" rx="10" fill="rgba(255,255,255,.07)" stroke="'+ch[2]+'" stroke-opacity=".45"/>');
    S.push('<text x="'+(cxr+wb/2)+'" y="56" font-size="8.5" font-weight="800" fill="#9dc4e8" text-anchor="middle" letter-spacing="1">'+xe(lab)+'</text>');
    S.push('<text x="'+(cxr+wb/2)+'" y="80" font-size="21" font-weight="800" fill="'+ch[2]+'" text-anchor="middle">'+xe(ch[1])+'</text>');});
  keys.forEach(k=>{const x=PAD+(+k)*(NW+HG);
    S.push('<text x="'+x+'" y="'+(HEAD+24)+'" font-size="10" font-weight="800" fill="#8ba0bb" letter-spacing="1.6">NIVEL '+k+'</text>');
    S.push('<line x1="'+x+'" y1="'+(HEAD+29)+'" x2="'+(x+NW)+'" y2="'+(HEAD+29)+'" stroke="#cfdcee"/>');});
  const links=[];
  list.forEach(a=>{const t=pos[a.id];if(!t)return;(a.dependencias||[]).forEach(d=>{const s=pos[d];if(!s)return;
    const crit=a.isCritical&&s.a.isCritical,sx=s.x+NW,sy=s.y+s.h/2,ex=t.x,ey=t.y+t.h/2,mx=sx+Math.max(26,Math.min(HG*.55,(ex-sx)/2));
    const path=Math.abs(ey-sy)<3?"M"+sx+" "+sy+" L"+(ex-10)+" "+ey:"M"+sx+" "+sy+" C"+mx+" "+sy+" "+mx+" "+ey+" "+(ex-10)+" "+ey;
    links.push('<path d="'+path+'" fill="none" stroke="'+(crit?"#e0243c":"#9db2cc")+'" stroke-width="'+(crit?2.6:1.7)+'" marker-end="url(#'+(crit?"arwC":"arw")+')"/>');
    links.push('<circle cx="'+sx+'" cy="'+sy+'" r="3.2" fill="'+(crit?"#e0243c":"#9db2cc")+'"/>');});});
  S.push('<g>'+links.join("")+'</g>');
  list.forEach(a=>{const p=pos[a.id];if(!p)return;const crit=!!a.isCritical;
    S.push('<g transform="translate('+p.x+','+p.y+')" filter="url(#sh)">');
    S.push('<rect width="'+NW+'" height="'+p.h+'" rx="15" fill="url(#'+(crit?"nC":"nN")+')" stroke="'+(crit?"#e0243c":"#cfdcee")+'" stroke-width="'+(crit?2:1.3)+'"/>');
    S.push('<path d="M0 15 A15 15 0 0 1 15 0 H'+(NW-15)+' A15 15 0 0 1 '+NW+' 15 V5 H0 Z" fill="'+(crit?"#e0243c":"#1668e3")+'" opacity=".9"/>');
    S.push(bodies[a.id]);S.push('</g>');});
  const ly=H-LEG+22;
  S.push('<rect x="'+PAD+'" y="'+(ly-24)+'" width="'+(W-PAD*2)+'" height="'+(LEG-16)+'" rx="14" fill="#ffffff" stroke="#d6e0ee"/>');
  S.push('<text x="'+(PAD+18)+'" y="'+(ly-4)+'" font-size="10" font-weight="800" fill="#8ba0bb" letter-spacing="1.6">LEYENDA</text>');
  let lx=PAD+18;
  [{t:"Actividad normal",c:"#1668e3",b:"#dceafe"},{t:"Ruta crítica (holgura 0)",c:"#e0243c",b:"#fde0e4"},{t:"Dependencia Fin → Inicio",c:"#9db2cc",a:1},{t:"Dependencia crítica",c:"#e0243c",a:1}].forEach(it=>{
    if(it.a){S.push('<line x1="'+lx+'" y1="'+(ly+20)+'" x2="'+(lx+30)+'" y2="'+(ly+20)+'" stroke="'+it.c+'" stroke-width="2.2" marker-end="url(#'+(it.c==="#e0243c"?"arwC":"arw")+')"/>');lx+=38;}
    else{S.push('<rect x="'+lx+'" y="'+(ly+13)+'" width="18" height="14" rx="4" fill="'+it.b+'" stroke="'+it.c+'" stroke-width="1.6"/>');lx+=25;}
    S.push('<text x="'+lx+'" y="'+(ly+24)+'" font-size="11" font-weight="600" fill="#4a5f7a">'+xe(it.t)+'</text>');lx+=mText(it.t,"600 11px "+SF)+30;});
  S.push('<text x="'+(PAD+18)+'" y="'+(ly+48)+'" font-size="10" fill="#8ba0bb">Cada cuadro: código, nombre, ruta, duración, holgura, inicio, fin, responsables, dependencias, etiquetas, nivel, ID y estado Kanban.</text>');
  S.push('<text x="'+(W-PAD-18)+'" y="'+(ly+48)+'" font-size="10" font-weight="700" fill="#b9c8dd" text-anchor="end">Inicio '+xe(c.start?fmtD(fDate(c.start)):"—")+'  →  Fin '+xe(c.end?fmtD(fDate(c.end)):"—")+'</text>');
  S.push('</svg>');
  return{svg:S.join("\n"),w:W,h:H,nodes:list.length};
}
function exportNetworkSVG(){try{const r=buildNetworkSVG();
if(!r){toast("No hay actividades EDT con duración para generar la red","bad");return;}
downloadBlob(r.svg,"image/svg+xml;charset=utf-8","Red_EDT_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+".svg");
addLog("Diagrama de red exportado a SVG ("+r.nodes+" nodos)");saveData(true);
toast("SVG descargado · "+r.nodes+" nodos con información completa","ok");}catch(e){console.error(e);toast("No se pudo generar el SVG: "+e.message,"bad");}}

/* ═════ KANBAN ═════ */
function setKbFilter(f){kbFilter=f;document.querySelectorAll("[data-kf]").forEach(b=>b.classList.toggle("on",b.dataset.kf===f));renderKanban();}
function tagClass(t,i){let h=0;for(let j=0;j<t.length;j++)h=(h*31+t.charCodeAt(j))>>>0;return"t"+((h+i)%8);}
function initials(n){return String(n).trim().split(/\s+/).map(w=>w[0]||"").join("").slice(0,2).toUpperCase();}
function renderKanban(){try{const c=computeCPM();let list=c.rows.filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0);
if(kbFilter==="critical")list=list.filter(a=>a.isCritical);if(kbFilter==="noHolgura")list=list.filter(a=>a.holgura<=0);
const n=k=>list.filter(a=>(a.kb||"todo")===k).length,tot=list.length,done=n("done"),pct=tot?Math.round(done/tot*100):0;
document.getElementById("kbStats").innerHTML='<div class="ks"><div class="n">'+tot+'</div><div class="l">Total</div></div><div class="ks i"><div class="n">'+n("todo")+'</div><div class="l">Por hacer</div></div><div class="ks w"><div class="n">'+n("inprogress")+'</div><div class="l">En progreso</div></div><div class="ks"><div class="n">'+n("review")+'</div><div class="l">En revisión</div></div><div class="ks o"><div class="n">'+done+'</div><div class="l">Completadas</div></div><div class="ks c"><div class="n">'+list.filter(a=>a.isCritical).length+'</div><div class="l">Críticas</div></div>';
document.getElementById("kbBar").style.width=pct+"%";document.getElementById("kbPct").textContent=pct+"%";
KB.forEach(col=>{const box=document.getElementById(col.box),cnt=document.getElementById(col.c);if(!box)return;
const items=list.filter(a=>(a.kb||"todo")===col.k);if(cnt)cnt.textContent=items.length;
if(!items.length){box.innerHTML='<div class="kb-empty"><span class="e">'+col.i+'</span>Sin actividades</div>';return;}
box.innerHTML=items.map(a=>{const avs=(a.responsables||[]).slice(0,4).map((r,i)=>'<div class="av a'+((i%5)+1)+'" title="'+esc(r)+'">'+initials(r)+'</div>').join("");
const tags=(a.tags||[]).map((t,i)=>'<span class="kb-tag '+tagClass(t,i)+'">'+esc(t)+'</span>').join(""),hc=a.holgura<=0?"z":a.holgura<=3?"l":"o";
return'<div class="kb-card'+(a.isCritical?" c":"")+(a.kb==="done"?" d":"")+'" draggable="true" data-id="'+a.id+'"><div class="kh"><span class="kc">'+esc(a.codigo||"—")+'</span><div class="kbs">'+(a.isCritical?'<span class="kb-b c">Crítica</span>':"")+'<span class="kb-b l">L'+a.nivel+'</span></div></div>'+(tags?'<div class="kb-tags">'+tags+'</div>':"")+'<div class="kn">'+esc(a.nombre)+'</div><div class="kb-meta"><div class="kb-mi"><span class="kb-ml">Duración</span><span class="kb-mv">'+(a.durCalc||a.duracion)+' d</span></div><div class="kb-mi"><span class="kb-ml">Holgura</span><span class="kb-mv'+(a.holgura<=0?" bad":"")+'">'+a.holgura+' d</span></div></div><div class="kb-resp"><span style="font-size:11px">👤</span><div class="avs">'+(avs||'<span style="font-size:10px;color:var(--text3)">Sin asignar</span>')+'</div></div><div class="kb-foot"><div class="kb-dates"><span>📅 '+fmtD(a.fechaInicio)+'</span><span>🏁 '+fmtD(a.fechaFin)+'</span></div><span class="holg '+hc+'">'+a.holgura+'d</span></div></div>';}).join("");
box.querySelectorAll(".kb-card").forEach(card=>{
card.addEventListener("dragstart",e=>{kbDrag=+card.dataset.id;card.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",kbDrag);});
card.addEventListener("dragend",()=>{card.classList.remove("dragging");kbDrag=null;document.querySelectorAll(".kb-col").forEach(x=>x.classList.remove("dover"));});
card.addEventListener("dblclick",()=>editEdt(+card.dataset.id));});});}catch(e){console.error(e);}}
document.querySelectorAll(".kb-col").forEach(col=>{
col.addEventListener("dragover",e=>{e.preventDefault();col.classList.add("dover");});
col.addEventListener("dragleave",e=>{if(!col.contains(e.relatedTarget))col.classList.remove("dover");});
col.addEventListener("drop",e=>{e.preventDefault();col.classList.remove("dover");const id=kbDrag||+e.dataTransfer.getData("text/plain");if(!id)return;
const a=DATA.edt.find(x=>x.id===id);if(!a)return;const to=col.dataset.s;if((a.kb||"todo")===to)return;
const from=KB_NAMES[a.kb||"todo"];a.kb=to;addLog('Kanban: "'+a.nombre+'" '+from+" → "+KB_NAMES[to]);saveData(true);renderKanban();toast("Movida a "+KB_NAMES[to],"ok");});});



/* ═════ NOTAS, TAREAS Y RECORDATORIOS ═════ */
function noteStamp(v){if(!v)return"—";const d=new Date(v);return isNaN(d.getTime())?esc(v):d.toLocaleString(DATA.config.fecha||"es-ES");}
function noteDate(v){if(!v)return"—";const d=new Date(String(v).slice(0,10)+"T00:00:00");return isNaN(d.getTime())?esc(v):d.toLocaleDateString(DATA.config.fecha||"es-ES");}
function noteTagOptions(){const sel=document.getElementById("notesTag");if(!sel)return;const current=sel.value||"all",tags=Array.from(new Set(DATA.notas.flatMap(n=>n.tags||[]))).sort((a,b)=>a.localeCompare(b,"es"));sel.innerHTML='<option value="all">Todas las etiquetas</option>'+tags.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join("");sel.value=tags.includes(current)?current:"all";}
function notePlaceholderText(){const base="Escribe los detalles…",lang=uiLanguageCode(),d=UI_TRANSLATIONS[lang]||{};return lang==="es"?base:String(d["@placeholder:"+base]||d[base]||base).replace(/^@placeholder:/,"");}
function noteInlineHTML(s){return esc(s).replace(/\*\*(?=\S)(.+?)\*\*/g,"<b>$1</b>");}
function noteCheckMatch(line){return/^\s*[-*+]\s\[( |x|X)\](?:\s(.*))?$/.exec(String(line));}
function notePlainText(s){return String(s||"").split("\n").map(l=>{const m=noteCheckMatch(l);return m?(m[2]||""):l;}).join("\n").replace(/\*\*(?=\S)(.+?)\*\*/g,"$1");}
function noteChecklistStats(s){let t=0,d=0;String(s||"").split("\n").forEach(l=>{const m=noteCheckMatch(l);if(m){t++;if(m[1]!==" ")d++;}});return{total:t,done:d};}
function noteBodyHTML(n){return String(n.contenido||"").split("\n").map((l,i)=>{const m=noteCheckMatch(l);if(m){const on=m[1]!==" ";return'<label class="nchk-view'+(on?' on':'')+'"><input type="checkbox"'+(on?' checked':'')+' onchange="toggleNoteCheck('+n.id+','+i+',this.checked)"><span>'+noteInlineHTML(m[2]||"")+'</span></label>';}return l.trim()?'<div>'+noteInlineHTML(l)+'</div>':'<div><br></div>';}).join("");}
function toggleNoteCheck(id,line,on){const n=DATA.notas.find(x=>x.id===id);if(!n)return;const L=String(n.contenido||"").split("\n"),m=noteCheckMatch(L[line]);if(!m)return;L[line]=L[line].replace(/\[( |x|X)\]/,on?"[x]":"[ ]");n.contenido=L.join("\n");n.updatedAt=new Date().toISOString();saveData(true);renderNotas();renderMdStats();}
function noteEditorHTML(s){const txt=String(s||"");if(!txt)return"";return txt.split("\n").map(l=>{const m=noteCheckMatch(l);if(m){const c=noteInlineHTML(m[2]||"");return'<div class="nchk" data-c="'+(m[1]!==" "?"1":"0")+'">'+(c||"<br>")+'</div>';}const c=noteInlineHTML(l);return'<div>'+(c||"<br>")+'</div>';}).join("");}
function noteEditorToText(ed){if(!ed)return"";const lines=[];let segs=[],prefix=null;
const BLOCK=/^(DIV|P|LI|UL|OL|H[1-6]|BLOCKQUOTE|PRE|SECTION|ARTICLE|TABLE|TR|TD|TH)$/;
const fmt=()=>{const m=[];segs.forEach(s=>{if(m.length&&m[m.length-1].b===s.b)m[m.length-1].t+=s.t;else m.push({t:s.t,b:s.b});});return m.map(s=>{if(!s.b||!s.t.trim())return s.t;const x=/^(\s*)([\s\S]*?)(\s*)$/.exec(s.t);return x[1]+"**"+x[2]+"**"+x[3];}).join("");};
const flush=force=>{if(segs.length||force||prefix!==null)lines.push((prefix||"")+fmt());segs=[];prefix=null;};
const isBold=el=>{if(/^(B|STRONG)$/.test(el.tagName))return true;const w=el.style&&el.style.fontWeight;return w==="bold"||w==="bolder"||(+w>=600);};
const walk=(node,bold)=>{node.childNodes.forEach(ch=>{if(ch.nodeType===3){const parts=ch.nodeValue.replace(/\u00a0/g," ").replace(/\u200b/g,"").split("\n");parts.forEach((t,k)=>{if(k>0)flush(true);if(t)segs.push({t,b:bold});});return;}
if(ch.nodeType!==1)return;const tg=ch.tagName;if(tg==="BR"){flush(true);return;}if(tg==="INPUT"||tg==="STYLE"||tg==="SCRIPT")return;
if(BLOCK.test(tg)){if(segs.length||prefix!==null)flush();if(ch.classList&&ch.classList.contains("nchk"))prefix=ch.getAttribute("data-c")==="1"?"- [x] ":"- [ ] ";walk(ch,bold||isBold(ch));if(segs.length||prefix!==null)flush();return;}
walk(ch,bold||isBold(ch));});};
walk(ed,false);if(segs.length||prefix!==null)flush();
while(lines.length&&(!lines[lines.length-1].trim()||/^- \[( |x)\]\s*$/.test(lines[lines.length-1])))lines.pop();while(lines.length&&!lines[0].trim())lines.shift();
return lines.map(l=>l.replace(/\s+$/,"")).join("\n");}
function noteEditorBlock(ed,node){while(node&&node!==ed&&node.parentNode!==ed)node=node.parentNode;return node&&node!==ed?node:null;}
function noteEditorCurrentBlocks(ed){const sel=window.getSelection();if(!sel||!sel.rangeCount||!ed.contains(sel.anchorNode))return[];
let b=noteEditorBlock(ed,sel.anchorNode);if(!b||b.nodeType!==1||!/^(DIV|P)$/.test(b.tagName)){try{document.execCommand("formatBlock",false,"div");}catch(e){}b=noteEditorBlock(ed,sel.anchorNode);}
if(!b||b.nodeType!==1){const d=document.createElement("div");d.innerHTML="<br>";ed.appendChild(d);const r=document.createRange();r.setStart(d,0);r.collapse(true);sel.removeAllRanges();sel.addRange(r);return[d];}
const r=sel.getRangeAt(0);if(r.collapsed)return[b];return Array.from(ed.children).filter(c=>r.intersectsNode(c));}
function noteToggleChecklist(){const ed=document.getElementById("noteBody");if(!ed)return;ed.focus();const blocks=noteEditorCurrentBlocks(ed);if(!blocks.length)return;const allChk=blocks.every(b=>b.classList.contains("nchk"));
blocks.forEach(b=>{if(allChk){b.classList.remove("nchk");b.removeAttribute("data-c");if(!b.getAttribute("class"))b.removeAttribute("class");}else if(!b.classList.contains("nchk")){b.classList.add("nchk");b.setAttribute("data-c","0");}});}
function noteToggleBold(){const ed=document.getElementById("noteBody");if(!ed)return;ed.focus();try{document.execCommand("bold",false,null);}catch(e){}noteSyncToolbar();}
function noteSyncToolbar(){const b=document.getElementById("noteBoldBtn"),ed=document.getElementById("noteBody");if(!b||!ed)return;let on=false;try{const s=window.getSelection();on=!!(s&&s.rangeCount&&ed.contains(s.anchorNode)&&document.queryCommandState("bold"));}catch(e){}b.classList.toggle("on",on);}
function noteCaretAtBlockStart(block){const s=window.getSelection();if(!s||!s.rangeCount||!s.isCollapsed)return false;const r=document.createRange();r.setStart(block,0);try{r.setEnd(s.anchorNode,s.anchorOffset);}catch(e){return false;}return r.toString()==="";}
function setupNoteEditor(){const ed=document.getElementById("noteBody");if(!ed)return;
ed.addEventListener("mousedown",e=>{const blk=e.target&&e.target.closest?e.target.closest(".nchk"):null;if(!blk||!ed.contains(blk))return;const rect=blk.getBoundingClientRect();if(e.clientX-rect.left<=24){e.preventDefault();blk.setAttribute("data-c",blk.getAttribute("data-c")==="1"?"0":"1");}});
ed.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&(e.key==="b"||e.key==="B")){e.preventDefault();noteToggleBold();return;}
const s=window.getSelection();if(!s||!s.rangeCount)return;const blk=noteEditorBlock(ed,s.anchorNode);if(!blk||blk.nodeType!==1||!blk.classList.contains("nchk"))return;
if(e.key==="Enter"&&!e.shiftKey){if(!blk.textContent.trim()){e.preventDefault();blk.classList.remove("nchk");blk.removeAttribute("data-c");return;}setTimeout(()=>{const s2=window.getSelection();const cur=s2&&s2.rangeCount?noteEditorBlock(ed,s2.anchorNode):null;if(!cur||cur.nodeType!==1)return;const prev=cur.previousElementSibling;if(prev&&prev.classList.contains("nchk")&&!prev.textContent.trim())prev.setAttribute("data-c","0");else if(cur.classList.contains("nchk"))cur.setAttribute("data-c","0");},0);return;}
if(e.key==="Backspace"&&noteCaretAtBlockStart(blk)){e.preventDefault();blk.classList.remove("nchk");blk.removeAttribute("data-c");}});
ed.addEventListener("paste",e=>{const t=e.clipboardData&&e.clipboardData.getData("text/plain");if(t==null)return;e.preventDefault();document.execCommand("insertText",false,t);});
ed.addEventListener("keyup",noteSyncToolbar);ed.addEventListener("mouseup",noteSyncToolbar);ed.addEventListener("focus",noteSyncToolbar);}
function renderNotas(){const box=document.getElementById("notesList");if(!box)return;noteTagOptions();
const q=(val("notesSearch")||"").trim().toLocaleLowerCase("es"),from=val("notesFrom"),to=val("notesTo"),startFrom=val("notesStartFrom"),startTo=val("notesStartTo"),endFrom=val("notesEndFrom"),endTo=val("notesEndTo"),status=val("notesStatus")||"all",type=val("notesType")||"all",tag=val("notesTag")||"all";
const items=DATA.notas.filter(n=>{const written=String(n.createdAt||"").slice(0,10),start=String(n.fechaInicio||"").slice(0,10),end=String(n.fechaFin||"").slice(0,10);if(q&&!((n.titulo+" "+notePlainText(n.contenido)+" "+(n.tags||[]).join(" ")).toLocaleLowerCase("es").includes(q)))return false;
if(from&&written<from)return false;if(to&&written>to)return false;if(startFrom&&(!start||start<startFrom))return false;if(startTo&&(!start||start>startTo))return false;if(endFrom&&(!end||end<endFrom))return false;if(endTo&&(!end||end>endTo))return false;if(status==="open"&&n.completada)return false;if(status==="closed"&&!n.completada)return false;if(type!=="all"&&n.tipo!==type)return false;if(tag!=="all"&&!(n.tags||[]).includes(tag))return false;return true;})
.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
const count=document.getElementById("nbNotas");if(count)count.textContent=DATA.notas.filter(n=>!n.completada).length;
if(!items.length){box.innerHTML='<div class="card empty"><span class="em">📝</span><b>'+(DATA.notas.length?'No hay notas que coincidan con los filtros':'Todavía no hay notas ni tareas')+'</b><span>Agrega una nota o tarea para comenzar.</span></div>';return;}
box.innerHTML=items.map(n=>{
  const ck=noteChecklistStats(n.contenido),overdue=!n.completada&&n.reminder&&new Date(n.reminder).getTime()<=Date.now(),tags=(n.tags||[]).map(t=>'<span class="note-tag">'+esc(t)+'</span>').join("");
  return'<article class="note-item'+(n.completada?' done':'')+'"><input class="note-check" type="checkbox" aria-label="'+(n.completada?'Reabrir':'Cerrar')+' '+esc(n.tipo)+'" '+(n.completada?'checked':'')+' onchange="toggleNota('+n.id+')"><div class="note-main"><div class="note-item-head"><div><span class="badge '+(n.tipo==='tarea'?'b-pri':'b-info')+'">'+(n.tipo==='tarea'?'☑ TAREA':'📝 NOTA')+'</span> <span class="note-item-title">'+esc(n.titulo)+'</span></div><div class="note-actions"><button class="icon-btn" title="Editar" onclick="editNota('+n.id+')">✏️</button><button class="icon-btn del" title="Eliminar" onclick="deleteNota('+n.id+')">🗑</button></div></div>'+(n.contenido?'<div class="note-item-body">'+noteBodyHTML(n)+'</div>':'')+'<div class="note-meta">'+(ck.total?'<span>☑ '+ck.done+'/'+ck.total+'</span>':'')+'<span>✍️ Escrita: '+noteStamp(n.createdAt)+'</span>'+(n.fechaInicio?'<span>🗓️ Fecha inicial: '+noteDate(n.fechaInicio)+'</span>':'')+(n.fechaFin?'<span>🏁 Fecha final: '+noteDate(n.fechaFin)+'</span>':'')+(n.updatedAt&&n.updatedAt!==n.createdAt?'<span>↻ Actualizada: '+noteStamp(n.updatedAt)+'</span>':'')+(n.reminder?'<span class="note-reminder'+(overdue?' overdue':'')+'">🔔 Recordatorio: '+noteStamp(n.reminder)+(overdue?' · vencido':'')+'</span>':'')+'<span>'+(n.completada?'✅ Cerrada':'◯ Abierta')+'</span></div>'+(tags?'<div class="note-tags">'+tags+'</div>':'')+'</div></article>';
}).join("");}
function editNota(id,tipoInicial){const old=id!=null?DATA.notas.find(n=>n.id===id):null;if(id!=null&&!old)return;const n=old||{tipo:tipoInicial||"nota",titulo:"",contenido:"",tags:[],fechaInicio:"",fechaFin:"",createdAt:new Date().toISOString(),reminder:"",completada:false};
const html='<div class="fgrid"><div class="fg"><label>Tipo</label><select id="noteType"><option value="nota"'+(n.tipo==="nota"?' selected':'')+'>Nota</option><option value="tarea"'+(n.tipo==="tarea"?' selected':'')+'>Tarea</option></select></div><div class="fg"><label>Fecha de escritura</label><input type="text" readonly value="'+esc(noteStamp(n.createdAt))+'"></div><div class="fg full"><label>Título</label><input id="noteTitle" maxlength="180" value="'+esc(n.titulo)+'" placeholder="Título de la nota o tarea"></div><div class="fg"><label>Fecha inicial</label><input id="noteStartDate" type="date" value="'+esc(n.fechaInicio||"")+'"></div><div class="fg"><label>Fecha final</label><input id="noteEndDate" type="date" value="'+esc(n.fechaFin||"")+'"></div><div class="fg full"><label>Contenido / descripción</label><div class="note-editor-wrap"><div class="note-editor-tb"><button type="button" class="btn btn-sm" id="noteBoldBtn" title="Negrita (Ctrl+B)" onmousedown="event.preventDefault()" onclick="noteToggleBold()"><b>B</b>&nbsp;Negrita</button><button type="button" class="btn btn-sm" title="Convertir la línea en casilla de verificación" onmousedown="event.preventDefault()" onclick="noteToggleChecklist()">☑&nbsp;Casilla</button><span class="hint">Haz clic en una casilla para marcarla</span></div><div id="noteBody" class="note-editor" contenteditable="true" role="textbox" aria-multiline="true" spellcheck="true" data-i18n-ignore data-placeholder="'+esc(notePlaceholderText())+'">'+noteEditorHTML(n.contenido)+'</div></div></div><div class="fg"><label>🔔 Recordatorio</label><input id="noteReminder" type="datetime-local" value="'+esc(n.reminder||"")+'"><span class="hint">Opcional; se activará mientras Flow Plan esté abierto.</span></div><div class="fg"><label>Etiquetas (separadas por coma)</label><input id="noteTags" value="'+esc((n.tags||[]).join(", "))+'" placeholder="ej.: Reunión, Compras"></div><div class="fg full"><label style="text-transform:none"><input id="noteDone" type="checkbox" '+(n.completada?'checked':'')+' style="width:auto;accent-color:var(--success);margin-right:7px">Cerrar esta nota o tarea</label></div></div>';
openModal((id!=null?'✏️ Editar':'＋ Nueva')+(n.tipo==='tarea'?' tarea':' nota'),html,()=>{const title=val("noteTitle").trim();if(!title){toast("El título es obligatorio","bad");return false;}
const fechaInicio=val("noteStartDate"),fechaFin=val("noteEndDate");if(fechaInicio&&fechaFin&&fechaInicio>fechaFin){toast("La fecha inicial no puede ser posterior a la fecha final","bad");return false;}
const tags=Array.from(new Set(val("noteTags").split(/[;,]/).map(t=>t.trim()).filter(Boolean))),now=new Date().toISOString(),record={id:old?old.id:(Math.max(Date.now(),...DATA.notas.map(x=>+x.id||0))+1),tipo:val("noteType"),titulo:title,contenido:noteEditorToText(document.getElementById("noteBody")),tags,fechaInicio,fechaFin,createdAt:old?old.createdAt:now,updatedAt:now,reminder:val("noteReminder"),completada:document.getElementById("noteDone").checked,reminderNotifiedAt:old&&old.reminder===val("noteReminder")?old.reminderNotifiedAt:""};
if(old){const ix=DATA.notas.findIndex(x=>x.id===old.id);DATA.notas[ix]=record;}else DATA.notas.unshift(record);addLog((old?"Nota/tarea actualizada: ":"Nota/tarea creada: ")+title);saveData(true);renderNotas();renderMdStats();toast("Nota o tarea guardada","ok");});setupNoteEditor();}
function toggleNota(id){const n=DATA.notas.find(x=>x.id===id);if(!n)return;n.completada=!n.completada;n.updatedAt=new Date().toISOString();addLog((n.completada?"Cerrada: ":"Reabierta: ")+n.titulo);saveData(true);renderNotas();renderMdStats();}
function deleteNota(id){const n=DATA.notas.find(x=>x.id===id);if(!n)return;if(!confirm('¿Eliminar "'+n.titulo+'"?'))return;DATA.notas=DATA.notas.filter(x=>x.id!==id);addLog("Nota/tarea eliminada: "+n.titulo);saveData(true);renderNotas();renderMdStats();}
function clearNotaFilters(){["notesSearch","notesFrom","notesTo","notesStartFrom","notesStartTo","notesEndFrom","notesEndTo"].forEach(id=>{const e=document.getElementById(id);if(e)e.value="";});const st=document.getElementById("notesStatus"),ty=document.getElementById("notesType"),tg=document.getElementById("notesTag");if(st)st.value="all";if(ty)ty.value="all";if(tg)tg.value="all";renderNotas();}
function notesMarkdown(){const all=DATA.notas.slice().sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))),open=all.filter(n=>!n.completada),closed=all.filter(n=>n.completada),L=["# Notas y tareas · "+(DATA.ficha.nombre||"Proyecto"),"","> Proyecto: "+(DATA.ficha.codigo||"—")+" · Exportado: "+new Date().toLocaleString(DATA.config.fecha||"es-ES"),"","## Resumen","","- Total: "+all.length,"- Abiertas: "+open.length,"- Cerradas: "+closed.length,""];
const section=(title,items)=>{L.push("## "+title,"",...(items.length?[]:["_Sin registros._",""]));items.forEach(n=>{L.push("### "+(n.tipo==="tarea"?"☑ Tarea: ":"📝 Nota: ")+n.titulo,"", "- Estado: "+(n.completada?"Cerrada":"Abierta"),"- Fecha inicial: "+(n.fechaInicio?noteDate(n.fechaInicio):"Sin definir"),"- Fecha final: "+(n.fechaFin?noteDate(n.fechaFin):"Sin definir"),"- Fecha de escritura: "+noteStamp(n.createdAt),"- Última actualización: "+noteStamp(n.updatedAt),"- Recordatorio: "+(n.reminder?noteStamp(n.reminder):"Sin alarma"),"- Etiquetas: "+((n.tags||[]).join(", ")||"Sin etiquetas"),"");if(n.contenido)L.push(n.contenido,"");L.push("---","");});};
section("Abiertas",open);section("Cerradas",closed);L.push("**Flow Plan V1.0.1 · CAQJ · GPL-3.0 (GNU General Public License v3)**");return L.join("\n");}
function exportNotasMarkdown(){try{const md=notesMarkdown(),name="Notas_Tareas_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+".md";downloadBlob(md,"text/markdown;charset=utf-8",name);addLog("Notas y tareas exportadas a Markdown ("+DATA.notas.length+")");saveData(true);toast("Notas y tareas exportadas a Markdown","ok");}catch(e){toast("No se pudo exportar: "+e.message,"bad");}}
async function requestNoteNotifications(){if(!("Notification" in window)){toast("Este navegador no admite notificaciones; se usarán avisos dentro de Flow Plan","bad");return;}try{const p=await Notification.requestPermission();toast(p==="granted"?"Alarmas de escritorio activadas":"Se usarán avisos dentro de Flow Plan","ok");}catch(e){toast("No se pudo solicitar permiso; se usarán avisos dentro de Flow Plan","bad");}}
function checkNotaReminders(){let changed=false;DATA.notas.forEach(n=>{if(n.completada||!n.reminder||n.reminderNotifiedAt)return;const when=new Date(n.reminder).getTime();if(!isFinite(when)||when>Date.now())return;n.reminderNotifiedAt=new Date().toISOString();changed=true;const msg="Recordatorio: "+n.titulo;
if("Notification" in window&&Notification.permission==="granted"){try{const notice=new Notification("Flow Plan · "+(n.tipo==="tarea"?"Tarea":"Nota"),{body:n.titulo,tag:"projecthub-note-"+n.id});notice.onclick=()=>{window.focus();document.querySelector('.nav-item[data-v="notas"]')?.click();};}catch(e){toast("🔔 "+msg,"ok");}}else toast("🔔 "+msg,"ok");});if(changed)saveData(true);}

/* ═════ ENTREGABLES ═════ */
function renderEntregables(){try{const tb=document.getElementById("entTbl");
tb.innerHTML=DATA.entregables.map((e,i)=>'<tr draggable="true" data-i="'+i+'"><td><b>'+esc(e.codigo)+'</b></td><td>'+esc(e.nombre)+'</td><td><span class="badge b-gray">'+esc(e.tipo)+'</span></td><td>'+esc(e.responsable)+'</td><td>'+fmtD(e.fecha)+'</td><td>'+statBadge(e.estado)+'</td><td><div class="pcell"><div class="prog"><i style="width:'+e.avance+'%"></i></div><b>'+e.avance+'%</b></div></td><td class="ra"><button class="icon-btn" onclick="editEntregable('+i+')">✏️</button><button class="icon-btn del" onclick="delEntregable('+i+')">🗑</button></td></tr>').join("")||'<tr><td colspan="8"><div class="empty"><span class="em">📦</span><b>Sin entregables</b></div></td></tr>';
tb.querySelectorAll("tr").forEach(r=>{r.addEventListener("dragstart",entS);r.addEventListener("dragover",entO);r.addEventListener("drop",entD);r.addEventListener("dragend",entE);});}catch(e){}}
function entS(e){dragEnt=+this.dataset.i;this.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",dragEnt);}
function entO(e){e.preventDefault();this.classList.add("dover");}
function entD(e){e.preventDefault();e.stopPropagation();this.classList.remove("dover");const t=+this.dataset.i;
if(dragEnt!=null&&dragEnt!==t){const it=DATA.entregables.splice(dragEnt,1)[0];DATA.entregables.splice(t,0,it);addLog("Entregable reordenado");saveData(true);renderEntregables();toast("Orden actualizado","ok");}}
function entE(){this.classList.remove("dragging");document.querySelectorAll("#entTbl tr").forEach(x=>x.classList.remove("dover"));dragEnt=null;}
function editEntregable(i){const e=i!=null?DATA.entregables[i]:{codigo:"E-"+String(DATA.entregables.length+1).padStart(3,"0"),nombre:"",tipo:"Documento",responsable:"",fecha:"",estado:"Pendiente",avance:0};
openModal((i!=null?"✏️ Editar":"📦 Nuevo")+" Entregable",'<div class="fgrid"><div class="fg"><label>Código</label><input id="gC" value="'+esc(e.codigo)+'"></div><div class="fg"><label>Tipo</label><select id="gT">'+["Documento","Plano","Obra","Informe","Acta"].map(t=>'<option'+(t===e.tipo?" selected":"")+'>'+t+'</option>').join("")+'</select></div><div class="fg full"><label>Nombre</label><input id="gN" value="'+esc(e.nombre)+'"></div><div class="fg"><label>Responsable</label><input id="gR" value="'+esc(e.responsable)+'"></div><div class="fg"><label>Fecha</label><input id="gF" type="date" value="'+esc(e.fecha)+'"></div><div class="fg"><label>Estado</label><select id="gE">'+["Pendiente","En curso","Aprobado","Rechazado"].map(s=>'<option'+(s===e.estado?" selected":"")+'>'+s+'</option>').join("")+'</select></div><div class="fg"><label>% Avance</label><input id="gA" type="number" min="0" max="100" value="'+e.avance+'"></div></div>',()=>{const n=val("gN").trim();if(!n){toast("Nombre requerido","bad");return false;}
const o={codigo:val("gC"),nombre:n,tipo:val("gT"),responsable:val("gR"),fecha:val("gF"),estado:val("gE"),avance:Math.max(0,Math.min(100,num("gA")))};
if(i!=null)DATA.entregables[i]=o;else DATA.entregables.push(o);addLog("Entregable guardado: "+n);saveData(true);renderAll();toast("Entregable guardado","ok");});}
function delEntregable(i){if(!confirm("¿Eliminar entregable?"))return;DATA.entregables.splice(i,1);saveData(true);renderAll();}

/* ═════ LOG / CONFIG ═════ */
function renderLog(){const el=document.getElementById("logBox");if(!el)return;
el.innerHTML=DATA.log.length?DATA.log.map(l=>'<div class="logrow"><div class="lt">'+new Date(l.fecha).toLocaleString(DATA.config.fecha||"es-ES")+'</div><div>'+esc(l.mensaje)+'</div></div>').join(""):'<div class="empty"><span class="em">🕓</span><b>Sin actividad registrada</b></div>';}
function clearLog(){if(!confirm("¿Limpiar el log?"))return;DATA.log=[];saveData(true);renderLog();renderMdStats();}
function renderConfig(){document.getElementById("cfgMon").value=DATA.config.moneda;document.getElementById("cfgDate").value=DATA.config.fecha;document.getElementById("cfgLanguage").value=DATA.config.idioma||"es";
document.querySelectorAll(".topt").forEach(e=>e.classList.toggle("on",e.dataset.th===(DATA.config.theme||"light")));
const s=document.getElementById("cfgSeq");if(s)s.textContent=riskSeq();
const o=DATA.config.mdOpts||{},set=(i,v)=>{const e=document.getElementById(i);if(e)e.checked=!!v;};
set("mdMermaid",o.mermaid);set("mdJson",o.json);set("mdLog",o.log);set("mdYaml",o.yaml);renderMdStats();renderResponsables();}
function saveConfig(){DATA.config.moneda=val("cfgMon");DATA.config.fecha=val("cfgDate");DATA.config.idioma=val("cfgLanguage")||"es";addLog("Configuración actualizada");saveData(true);renderAll();applyTheme();toast("Configuración guardada","ok");}
function resetAll(){if(!confirm("¿Restablecer TODOS los datos a la plantilla inicial?"))return;DATA=normalizeData(clone(SEED));saveData(true);applyTheme();renderAll();refreshEdt();toast("Datos restablecidos","ok");}
function setMdOpt(k,v){if(!DATA.config.mdOpts)DATA.config.mdOpts={mermaid:true,json:true,log:true,yaml:false};DATA.config.mdOpts[k]=!!v;saveData(true);renderMdStats();}

/* ═════ JSON ═════ */
function exportJSON(){try{downloadBlob(JSON.stringify(DATA,null,2),"application/json","proyecto_"+DATA.ficha.codigo+"_"+today()+".json");addLog("Proyecto exportado a JSON");saveData(true);toast("Proyecto exportado","ok");}catch(e){toast("Error: "+e.message,"bad");}}
function importJSON(ev){const f=ev.target.files[0];if(!f)return;const rd=new FileReader();
rd.onload=e=>{try{DATA=normalizeData(JSON.parse(e.target.result));addLog("Proyecto importado ("+DATA.edt.length+" act. EDT)");saveData(true);applyTheme();renderAll();refreshEdt();toast("Proyecto importado · EDT actualizado","ok");}catch(err){toast("Error: "+err.message,"bad");}ev.target.value="";};rd.readAsText(f);}

/* ═════ PROYECTOS ═════ */
const fsOK=()=>desktopMode||typeof window.showDirectoryPicker==="function";
async function openProjects(){
document.getElementById("projModal").classList.add("on");
if(desktopMode&&!dirHandle){try{dirHandle=await window.projectHubDesktop.getProjectDirectory();}catch(e){dirHandle=null;}}
document.getElementById("projWarn").innerHTML=fsOK()?"":'<div class="errbox">⚠️ Tu navegador no soporta acceso a carpetas. Usa Chrome o Edge de escritorio, o Exportar/Importar JSON.</div>';
if(dirHandle){document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(dirHandle.name)+"</code>";await listProjects();}}
function closeProjects(){document.getElementById("projModal").classList.remove("on");}
async function pickFolder(){if(!fsOK()){toast("Usa Chrome o Edge de escritorio","bad");return;}
try{
if(desktopMode){const chosen=await window.projectHubDesktop.chooseProjectDirectory();if(!chosen)return;
if(!dirHandle||dirHandle.path!==chosen.path){fileHandle=null;projName="";localStorage.removeItem("projectHubPortableActiveProject");updateChip();}
dirHandle=chosen;document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(chosen.name)+"</code>";
addLog("Carpeta: "+chosen.name);saveData(true);toast('Carpeta "'+chosen.name+'" seleccionada',"ok");await listProjects();return;}
const h=await window.showDirectoryPicker({mode:"readwrite"});let p=await h.queryPermission({mode:"readwrite"});
if(p!=="granted")p=await h.requestPermission({mode:"readwrite"});if(p!=="granted"){toast("Permiso denegado","bad");return;}
dirHandle=h;document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(h.name)+"</code>";
addLog("Carpeta: "+h.name);saveData(true);toast('Carpeta "'+h.name+'" seleccionada',"ok");await listProjects();}
catch(e){if(e.name!=="AbortError")toast("Error: "+e.message,"bad");}}
async function listProjects(){const box=document.getElementById("projList");
if(!dirHandle){box.innerHTML='<div class="warnbox">⚠️ No hay carpeta seleccionada.</div>';return;}
try{let out=[];
if(desktopMode){out=await window.projectHubDesktop.listProjects();out=out.map(p=>({...p,mtime:new Date(p.mtime)}));}
else{for await(const en of dirHandle.values()){if(en.kind==="file"&&en.name.toLowerCase().endsWith(".json")){
try{const f=await en.getFile(),d=JSON.parse(await f.text());const ea=Array.isArray(d.edt)?d.edt:(Array.isArray(d.edtActividades)?d.edtActividades:[]);
out.push({file:en.name,size:f.size,mtime:new Date(f.lastModified),nombre:(d.ficha&&d.ficha.nombre)||"Sin nombre",codigo:(d.ficha&&d.ficha.codigo)||"—",n:ea.length});}catch(e){}}}}
out.sort((a,b)=>b.mtime-a.mtime);
if(!out.length){box.innerHTML='<div class="empty"><span class="em">📂</span><b>Carpeta vacía</b></div>';return;}
box.innerHTML='<div style="font-size:11px;color:var(--text3);margin-bottom:8px;font-weight:700">'+out.length+' proyecto(s)</div><div class="plist">'+out.map(p=>{
const cur=fileHandle&&fileHandle.name===p.file,sz=p.size<1024?p.size+" B":p.size<1048576?(p.size/1024).toFixed(1)+" KB":(p.size/1048576).toFixed(1)+" MB";
return'<div class="pitem'+(cur?" cur":"")+'"><div class="pic">'+(cur?"✅":"📄")+'</div><div class="pin"><div class="pn">'+esc(p.nombre)+(cur?' <span class="badge b-ok">ACTUAL</span>':"")+'</div><div class="pm"><span>📁 '+esc(p.file)+'</span><span>🏷️ '+esc(p.codigo)+'</span><span>🗂️ '+p.n+' act.</span><span>📅 '+p.mtime.toLocaleString(DATA.config.fecha||"es-ES")+'</span><span>💾 '+sz+'</span></div></div><div style="display:flex;gap:5px"><button class="btn btn-p btn-sm" onclick="openProject(\''+p.file.replace(/'/g,"\\'")+'\')"'+(cur?" disabled":"")+'>'+(cur?"Abierto":"Abrir")+'</button><button class="icon-btn del" onclick="delProject(\''+p.file.replace(/'/g,"\\'")+'\')">🗑</button></div></div>';}).join("")+'</div>';}
catch(e){box.innerHTML='<div class="errbox">Error al listar: '+esc(e.message)+'</div>';}}
async function openProject(name){if(!dirHandle)return;try{
let fh,jsonText;if(desktopMode){fh={name};jsonText=await window.projectHubDesktop.readProject(name);}
else{fh=await dirHandle.getFileHandle(name);jsonText=await(await fh.getFile()).text();}
DATA=normalizeData(JSON.parse(jsonText));fileHandle=fh;projName=name.replace(/\.json$/i,"");if(desktopMode)localStorage.setItem("projectHubPortableActiveProject",name);
saveData(true);applyTheme();renderAll();refreshEdt();renderKanban();renderFicha();updateChip();
addLog("Proyecto abierto: "+name);saveData(true);closeProjects();toast('Proyecto "'+DATA.ficha.nombre+'" abierto',"ok");}catch(e){toast("Error: "+e.message,"bad");}}
async function saveProjectAs(){if(!dirHandle){toast("Selecciona una carpeta primero","bad");openProjects();return;}
const n=prompt("Nombre del archivo (sin extensión):",(DATA.ficha.codigo||"proyecto")+"_"+today());if(!n)return;
const safe=n.replace(/[^\w\-. áéíóúÁÉÍÓÚñÑ]/g,"_").trim();if(!safe){toast("Nombre inválido","bad");return;}
try{const filename=safe+".json";let fh;
if(desktopMode){await window.projectHubDesktop.writeProject(filename,JSON.stringify(DATA,null,2));fh={name:filename};}
else{fh=await dirHandle.getFileHandle(filename,{create:true});const w=await fh.createWritable();await w.write(JSON.stringify(DATA,null,2));await w.close();}
fileHandle=fh;projName=safe;if(desktopMode)localStorage.setItem("projectHubPortableActiveProject",filename);updateChip();
addLog("Guardado como: "+filename);saveData(true);toast('Guardado "'+filename+'"',"ok");await listProjects();}catch(e){toast("Error: "+e.message,"bad");}}
async function autoSave(){if(desktopMode){if(!fileHandle)return;await window.projectHubDesktop.saveActiveProject(fileHandle.name,JSON.stringify(DATA,null,2));return;}
if(!dirHandle||!fileHandle)return;const w=await fileHandle.createWritable();await w.write(JSON.stringify(DATA,null,2));await w.close();}
async function delProject(name){if(!dirHandle||!confirm('¿Eliminar "'+name+'"?'))return;
try{if(desktopMode)await window.projectHubDesktop.deleteProject(name);else await dirHandle.removeEntry(name);
if(fileHandle&&fileHandle.name===name){fileHandle=null;projName="";if(desktopMode)localStorage.removeItem("projectHubPortableActiveProject");updateChip();}
addLog("Proyecto eliminado: "+name);saveData(true);toast("Proyecto eliminado","ok");await listProjects();}catch(e){toast("Error: "+e.message,"bad");}}
function newProject(){if(!confirm("¿Crear un proyecto nuevo desde la plantilla?"))return;
DATA=normalizeData(clone(SEED));fileHandle=null;projName="";if(desktopMode)localStorage.removeItem("projectHubPortableActiveProject");saveData(true);applyTheme();renderAll();refreshEdt();updateChip();closeProjects();toast("Proyecto nuevo creado","ok");}
function updateChip(){const c=document.getElementById("projChip"),n=document.getElementById("projName");
if(projName){c.style.display="inline-flex";n.textContent=projName;}else c.style.display="none";}

/* ═════ EQUIPO / HOJAS ═════ */
function teamStats(){const c=computeCPM(),leaves=hierSort(c.rows).filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0),per={};
leaves.forEach(a=>(a.responsables||[]).forEach(r=>{const k=String(r).trim();if(!k)return;per[k]=per[k]||{n:0,c:0,d:0};
per[k].n++;if(a.isCritical)per[k].c++;per[k].d+=(a.durCalc!=null?a.durCalc:(+a.duracion||0));}));
const find=n=>{const k=Object.keys(per).find(x=>x.toLowerCase()===String(n).trim().toLowerCase());return k?per[k]:null;};
const members=DATA.equipo.map((e,i)=>{const s=find(e.nombre);return{n:i+1,nombre:e.nombre||"—",rol:e.rol||"—",email:e.email||"—",act:s?s.n:0,crit:s?s.c:0,dias:s?s.d:0};});
const externos=Object.keys(per).filter(n=>!DATA.equipo.some(e=>String(e.nombre).trim().toLowerCase()===n.toLowerCase())).map(n=>({nombre:n,act:per[n].n,crit:per[n].c,dias:per[n].d}));
const roles=Array.from(new Set(DATA.equipo.map(e=>e.rol).filter(Boolean)));
const dist=Object.keys(per).sort((a,b)=>per[b].n-per[a].n).map(n=>({nombre:n,act:per[n].n,crit:per[n].c,dias:per[n].d,pct:(leaves.length?(per[n].n/leaves.length*100).toFixed(1):"0.0")+"%"}));
return{members,externos,roles,dist,per,leaves:leaves.length};}
function collectSheets(){const f=DATA.ficha,e=evm(),c=computeCPM(),bt=budgetTotals(),ts=teamStats(),S=[];
const add=(name,aoa,cols,header)=>S.push({name,aoa,cols:cols||null,header:header!==false});
add("01 Portada",[["INFORME DEL PROYECTO",""],["",""],["Proyecto",f.nombre],["Código",f.codigo],["Cliente",f.cliente],["Contratista",f.contratista],["Interventor",f.interventor],["Contrato",f.contrato],["Objeto",f.objeto],["Ubicación",f.ubicacion],["Ciudad / País",f.ciudad+" · "+f.pais],["Director",f.director],["Email",f.email],["Teléfono",f.telefono],["Inicio",f.fechaInicio],["Fin",f.fechaFin],["Duración EDT (días)",c.duration],["Calendario",DATA.config.weekend?"Todos los días":"Días hábiles"],["Presupuesto",f.presupuesto],["Moneda",f.moneda],["Estado",f.estado],["Fase",f.fase],["",""],["Equipo",DATA.equipo.length],["Hitos",DATA.hitos.length],["Entregables",DATA.entregables.length],["Actividades EDT",DATA.edt.length],["Riesgos activos",DATA.riesgos.filter(r=>r.activo!==false).length],["Próximo ID riesgo","R-"+pad(riskSeq())],["Órdenes de cambio",DATA.cambios.length],["",""],["SPI",e.SPI.toFixed(3)],["CPI",e.CPI.toFixed(3)],["",""],["Generado",new Date().toLocaleString("es-ES")],["Autor","Flow Plan V1.0.1 · CAQJ"]],[28,70],false);
add("02 Equipo",[["#","Nombre","Rol","Email","Actividades","Críticas","Días"]].concat(ts.members.map(m=>[m.n,m.nombre,m.rol,m.email,m.act,m.crit,m.dias])),[5,26,24,32,14,12,12]);
add("03 Colaboradores",[["Responsable","Actividades","Críticas","Días","Origen"]].concat(ts.externos.length?ts.externos.map(x=>[x.nombre,x.act,x.crit,x.dias,"Actividades EDT"]):[["Sin colaboradores externos","","","",""]]),[26,14,12,12,20]);
add("04 Carga responsable",[["Responsable","Actividades","% del total","Críticas","Días"]].concat(ts.dist.length?ts.dist.map(x=>[x.nombre,x.act,x.pct,x.crit,x.dias]):[["Sin responsables","","","",""]]),[26,14,14,12,12]);
add("05 Hitos",[["#","Hito","Fecha plan.","Fecha real","% Avance","Estado","Observaciones"]].concat(DATA.hitos.map((h,i)=>{const s=hitoState(h);return[i+1,h.nombre,h.fechaPlan,h.fechaReal||"",h.avance,s.st,h.obs||""];})),[5,36,14,14,11,18,34]);
add("06 Curva S",[["Mes","PV","EV","AC","SV","CV","SPI","CPI"]].concat(DATA.curvaS.map(x=>[x.mes,x.pv,x.ev,x.ac,x.ev-x.pv,x.ev-x.ac,x.pv?+(x.ev/x.pv).toFixed(3):"",x.ac?+(x.ev/x.ac).toFixed(3):""])),[13,15,15,15,14,14,9,9]);
add("07 EVM",[["Indicador","Valor","Descripción"],["BAC",e.BAC,"Presupuesto al cierre"],["PV",e.PV,"Valor planificado"],["EV",e.EV,"Valor ganado"],["AC",e.AC,"Costo real"],["SV",e.SV,"Variación de cronograma"],["CV",e.CV,"Variación de costo"],["SPI",+e.SPI.toFixed(3),"Índice de cronograma"],["CPI",+e.CPI.toFixed(3),"Índice de costo"],["EAC",e.EAC,"Estimación al cierre"],["ETC",e.ETC,"Costo por terminar"],["VAC",e.VAC,"Variación al cierre"],["TCPI",+e.TCPI.toFixed(3),"Índice para cumplir"]],[16,20,44]);
add("08 Costos",[["Código","Partida","Presupuesto","Comprometido","Ejecutado","Saldo","% Ejec."]].concat(DATA.partidas.map(p=>[p.codigo,p.nombre,p.presupuesto,p.comprometido,p.ejecutado,p.presupuesto-p.ejecutado,p.presupuesto?+(p.ejecutado/p.presupuesto*100).toFixed(1):0])).concat([["TOTAL","",bt.tot,bt.com,bt.eje,bt.tot-bt.eje,bt.tot?+(bt.eje/bt.tot*100).toFixed(1):0]]),[10,36,16,16,16,16,11]);
add("09 Cronograma",[["Actividad","Responsable","Inicio","Fin","Días","% Avance","Estado"]].concat(DATA.actividades.map(a=>[a.nombre,a.responsable,a.inicio,a.fin,dBetween(a.inicio,a.fin),a.avance,a.estado==="done"?"Completada":a.estado==="progress"?"En curso":"Pendiente"])),[36,24,13,13,10,11,14]);
add("10 EDT CPM",[["Nivel","Código","Actividad","Responsables","Duración","Dependencias","Inicio","Fin","Holgura","Ruta","Kanban","Etiquetas"]].concat(hierSort(c.rows).map(a=>[a.nivel,a.codigo,a.nombre,(a.responsables||[]).join(", "),a.durCalc!=null?a.durCalc:a.duracion,(a.dependencias||[]).join(", "),a.fechaInicio||"",a.fechaFin||"",a.fase?"":a.holgura,a.isCritical?"CRÍTICA":"Normal",KB_NAMES[a.kb||"todo"],(a.tags||[]).join(", ")])),[7,10,42,26,11,15,13,13,10,11,14,22]);
add("11 Kanban",[["Columna","Código","Actividad","Etiquetas","Responsables","Duración","Holgura","Crítica"]].concat(hierSort(c.rows).filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0).sort((a,b)=>KB_STATES.indexOf(a.kb||"todo")-KB_STATES.indexOf(b.kb||"todo")).map(a=>[KB_NAMES[a.kb||"todo"],a.codigo,a.nombre,(a.tags||[]).join(", "),(a.responsables||[]).join(", "),a.durCalc!=null?a.durCalc:a.duracion,a.holgura,a.isCritical?"SÍ":"No"])),[15,10,38,24,26,11,10,10]);
add("12 Riesgos",[["ID","Riesgo","Categoría","Prob.","Imp.","Score","Nivel","Estrategia","Responsable","Causa raíz","Plan de mejora","Estado"]].concat(sortedRisks().map(r=>{const L=riskLevel(r);return["R-"+pad(r.id),r.riesgo,r.categoria,r.prob,r.imp,L.s,L.txt,r.estrategia,r.responsable,r.causaRaiz,r.planMejora,r.activo===false?"Inactivo":"Activo"];})),[9,38,14,8,8,8,11,13,20,38,38,11]);
add("13 Serie riesgos",[["Concepto","Valor"],["Próximo ID","R-"+pad(riskSeq())],["Registrados",DATA.riesgos.length],["IDs retirados",Math.max(0,(riskSeq()-1)-DATA.riesgos.length)],["Nota","La serie es acumulativa; los IDs eliminados no se reutilizan."]],[26,52]);
add("14 Cambios",[["N° OC","Descripción","Tipo","Impacto costo","Impacto días","Estado","Fecha"]].concat(DATA.cambios.map(x=>[x.id,x.descripcion,x.tipo,x.impactoCosto,x.impactoTiempo,x.estado,x.fecha])),[11,42,13,15,13,15,13]);
add("15 Entregables",[["Código","Entregable","Tipo","Responsable","Fecha","Estado","% Avance"]].concat(DATA.entregables.map(x=>[x.codigo,x.nombre,x.tipo,x.responsable,x.fecha,x.estado,x.avance])),[11,36,13,24,13,14,11]);
add("16 Festivos",[["Fecha","Mes","Festivo"]].concat(DATA.config.festivos.slice().sort((a,b)=>a.mes-b.mes||a.dia-b.dia).map(x=>[String(x.dia).padStart(2,"0")+"/"+String(x.mes).padStart(2,"0"),MONTHS[x.mes-1],x.nombre])),[12,16,34]);
add("17 Alertas",[["Tipo","Situación","Detalle","Magnitud"]].concat(alertsList().map(a=>[a.t==="bad"?"Crítica":a.t==="info"?"Info":"Advertencia",a.ti,a.d,a.m])),[14,42,40,20]);
return S;}

/* ═════ EXCEL GENERAL ═════ */
async function exportFullXLSX(){
  const fname="Proyecto_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+".xlsx";
  let sheets=[];try{sheets=collectSheets();}catch(e){toast("No se pudieron preparar los datos: "+e.message,"bad");return;}
  if(!sheets.length){toast("No hay datos para exportar","bad");return;}
  if(typeof XLSX!=="undefined"){try{const wb=XLSX.utils.book_new();
    sheets.forEach(s=>{const ws=XLSX.utils.aoa_to_sheet(s.aoa);if(s.cols)ws["!cols"]=s.cols.map(w=>({wch:w}));XLSX.utils.book_append_sheet(wb,ws,s.name.slice(0,31));});
    XLSX.writeFile(wb,fname);addLog("Excel general exportado ("+sheets.length+" hojas)");saveData(true);toast("Excel generado · "+sheets.length+" hojas","ok");return;}catch(e){console.warn(e);}}
  try{const html='<html><head><meta charset="utf-8"></head><body>'+sheets.map(s=>'<h3>'+esc(s.name)+'</h3><table border="1">'+s.aoa.map((r,i)=>'<tr>'+r.map(c=>(i===0&&s.header?'<th>':'<td>')+esc(c==null?"":c)+(i===0&&s.header?'</th>':'</td>')).join("")+'</tr>').join("")+'</table><br>').join("")+'</body></html>';
  downloadBlob("\ufeff"+html,"application/vnd.ms-excel",fname.replace(/\.xlsx$/,".xls"));toast("Excel exportado en formato compatible (.xls)","ok");}
  catch(e){toast("No se pudo exportar el Excel: "+e.message,"bad");}}

/* ══════════════════════════════════════════════════════════
   MARKDOWN · proyecto completo, compatible con Joplin
   ══════════════════════════════════════════════════════════ */
const mdCell=v=>String(v==null||v===""?"—":v).replace(/\|/g,"\\|").replace(/\r?\n/g,"<br>");
function mdTable(head,rows){if(!rows||!rows.length)return "_Sin registros en esta sección._\n";
return"| "+head.map(mdCell).join(" | ")+" |\n|"+head.map(()=>"---").join("|")+"|\n"+rows.map(r=>"| "+r.map(mdCell).join(" | ")+" |").join("\n")+"\n";}
function mdBar(p,w){w=w||12;const v=Math.max(0,Math.min(100,+p||0)),n=Math.round(w*v/100);return"█".repeat(n)+"░".repeat(w-n)+" "+v.toFixed(1)+"%";}
const mmSafe=s=>String(s==null?"":s).replace(/[:;,]/g," ").replace(/["<>{}|]/g,"").replace(/\s+/g," ").trim();
function buildMarkdown(){
  const f=DATA.ficha,e=evm(),c=computeCPM(),bt=budgetTotals(),ts=teamStats(),nm=networkModel();
  const o=DATA.config.mdOpts||{},now=new Date(),av=e.BAC?e.EV/e.BAC*100:0;
  const totD=dBetween(f.fechaInicio,f.fechaFin),passD=dBetween(f.fechaInicio,today()),tp=totD?passD/totD*100:0;
  const L=[],push=s=>L.push(s),secs=[];
  const H2=t=>{const id="sec-"+(secs.length+1);secs.push({t,id});push("\n---\n");push('<a id="'+id+'"></a>\n');push("## "+t+"\n");};
  if(o.yaml){push("---");push('title: "'+String(f.nombre).replace(/"/g,'\\"')+'"');push('codigo: "'+f.codigo+'"');
    push('cliente: "'+String(f.cliente).replace(/"/g,'\\"')+'"');push('estado: "'+f.estado+'"');push('moneda: "'+f.moneda+'"');
    push('presupuesto: '+f.presupuesto);push('inicio: "'+f.fechaInicio+'"');push('fin: "'+f.fechaFin+'"');
    push('duracion_cpm_dias: '+c.duration);push('spi: '+e.SPI.toFixed(3));push('cpi: '+e.CPI.toFixed(3));
    push('generado: "'+now.toISOString()+'"');push('generador: "Flow Plan V1.0.1 · CAQJ"');push("tags: [proyecto, gestion, edt, cpm, evm, riesgos]");push("---\n");}
  push("# 🏗️ "+f.nombre+"\n");
  push("> **"+f.codigo+"** · "+f.cliente+" · Contrato "+f.contrato+"  ");
  push("> Informe integral generado el **"+now.toLocaleString(DATA.config.fecha||"es-ES")+"** con Flow Plan V1.0.1 (CAQJ).\n");
  push("## 📌 Resumen ejecutivo\n");
  push(mdTable(["Indicador","Valor","Lectura"],[
    ["Estado del proyecto",f.estado,f.fase],
    ["SPI · Cronograma",e.SPI.toFixed(3),e.SPI>=1?"✅ Al día":"⚠️ Retrasado"],
    ["CPI · Costo",e.CPI.toFixed(3),e.CPI>=1?"✅ Eficiente":"⚠️ Sobrecosto"],
    ["Avance físico","`"+mdBar(av)+"`",av>=tp?"Adelantado vs tiempo":"Atrasado vs tiempo"],
    ["Avance de tiempo","`"+mdBar(tp)+"`",passD+" de "+totD+" días"],
    ["Presupuesto (BAC)",money(e.BAC),f.moneda],["Ejecutado (AC)",money(e.AC),(bt.tot?(bt.eje/bt.tot*100).toFixed(1):"0")+"% del presupuesto"],
    ["Pronóstico (EAC)",money(e.EAC),e.EAC<=e.BAC?"Dentro de presupuesto":"Excede presupuesto"],
    ["Saldo disponible",money(bt.tot-bt.eje),"Comprometido "+money(bt.com)],
    ["Duración EDT (CPM)",c.duration+" días",DATA.config.weekend?"Calendario completo":"Días hábiles"],
    ["Ruta crítica",c.critical.length+" actividades","Holgura cero"],
    ["Equipo",DATA.equipo.length+" miembros",ts.roles.length+" roles distintos"],
    ["Hitos",DATA.hitos.length,DATA.hitos.filter(h=>h.avance>=100).length+" cumplidos"],
    ["Entregables",DATA.entregables.length,DATA.entregables.filter(x=>x.estado==="Aprobado").length+" aprobados"],
    ["Riesgos activos",DATA.riesgos.filter(r=>r.activo!==false).length,"Exposición "+DATA.riesgos.filter(r=>r.activo!==false).reduce((s,r)=>s+r.prob*r.imp,0)+" pts"],
    ["Órdenes de cambio",DATA.cambios.length,DATA.cambios.filter(x=>x.estado==="Aprobada").length+" aprobadas"]]));
  const toc=["Ficha técnica del proyecto","Equipo del proyecto","Hitos contractuales","Curva S y valor ganado (EVM)","Presupuesto y control de costos","Cronograma de actividades","EDT / WBS · Ruta crítica (CPM)","Diagrama de red del EDT","Tablero Kanban","Gestión de riesgos","Control de cambios","Entregables y documentos","Calendario y días festivos","Alertas activas","Configuración del sistema","Notas y tareas"];
  if(o.log)toc.push("Anexo A · Bitácora del sistema");
  if(o.json)toc.push("Anexo B · Datos crudos del proyecto (JSON)");
  push("\n## 🧭 Índice\n");
  toc.forEach((t,i)=>push((i+1)+". ["+t+"](#sec-"+(i+1)+")"));push("");
  H2("Ficha técnica del proyecto");
  push(mdTable(["Campo","Valor"],[["Nombre",f.nombre],["Código",f.codigo],["Cliente",f.cliente],["Contratista",f.contratista],["Interventor",f.interventor],["Contrato",f.contrato],["Ubicación",f.ubicacion],["Ciudad",f.ciudad],["País",f.pais],["Fecha de inicio",fmtD(f.fechaInicio)],["Fecha de fin",fmtD(f.fechaFin)],["Plazo contractual",totD+" días"],["Plazo EDT (CPM)",c.duration+" días"],["Presupuesto",money(f.presupuesto)+" "+f.moneda],["Director",f.director],["Email",f.email],["Teléfono",f.telefono],["Estado",f.estado],["Fase",f.fase]]));
  push("**Objeto del contrato**\n");push("> "+String(f.objeto||"—")+"\n");
  if(f.descripcion){push("**Descripción**\n");push("> "+f.descripcion+"\n");}
  H2("Equipo del proyecto");
  push(mdTable(["#","Nombre","Rol / Cargo","Email","Actividades EDT","En ruta crítica","Días asignados"],ts.members.map(m=>[m.n,m.nombre,m.rol,m.email,m.act,m.crit,m.dias])));
  push("### Carga de trabajo por responsable\n");
  push(mdTable(["Responsable","Actividades","% del total","En ruta crítica","Días","Distribución"],ts.dist.map(x=>[x.nombre,x.act,x.pct,x.crit,x.dias,"`"+mdBar(x.act/(ts.leaves||1)*100,10)+"`"])));
  if(ts.externos.length){push("### Colaboradores del EDT no registrados en ficha\n");push(mdTable(["Responsable","Actividades","En ruta crítica","Días"],ts.externos.map(x=>[x.nombre,x.act,x.crit,x.dias])));}
  H2("Hitos contractuales");
  push(mdTable(["#","Hito","Fecha planificada","Fecha real","Avance","Estado","Observaciones"],DATA.hitos.map((h,i)=>{const s=hitoState(h);return[i+1,h.nombre,fmtD(h.fechaPlan),fmtD(h.fechaReal),"`"+mdBar(h.avance,8)+"`",s.st,h.obs||"—"];})));
  H2("Curva S y valor ganado (EVM)");
  push("### Serie mensual acumulada\n");
  push(mdTable(["Mes","PV","EV","AC","SV","CV","SPI","CPI"],DATA.curvaS.map(x=>[x.mes,money(x.pv),money(x.ev),money(x.ac),money(x.ev-x.pv),money(x.ev-x.ac),x.pv?(x.ev/x.pv).toFixed(3):"—",x.ac?(x.ev/x.ac).toFixed(3):"—"])));
  push("### Indicadores al período "+e.mes+"\n");
  push(mdTable(["Indicador","Valor","Descripción"],[["BAC",money(e.BAC),"Presupuesto al cierre"],["PV",money(e.PV),"Valor planificado acumulado"],["EV",money(e.EV),"Valor ganado acumulado"],["AC",money(e.AC),"Costo real acumulado"],["SV",money(e.SV),"Variación de cronograma (EV − PV)"],["CV",money(e.CV),"Variación de costo (EV − AC)"],["SPI",e.SPI.toFixed(3),"Índice de desempeño de cronograma"],["CPI",e.CPI.toFixed(3),"Índice de desempeño de costo"],["EAC",money(e.EAC),"Estimación del costo al cierre"],["ETC",money(e.ETC),"Costo pendiente por ejecutar"],["VAC",money(e.VAC),"Variación estimada al cierre"],["TCPI",e.TCPI.toFixed(3),"Índice requerido para cumplir"]]));
  H2("Presupuesto y control de costos");
  push(mdTable(["Código","Partida","Presupuesto","Comprometido","Ejecutado","Saldo","% Ejecución"],
    DATA.partidas.map(p=>[p.codigo,p.nombre,money(p.presupuesto),money(p.comprometido),money(p.ejecutado),money(p.presupuesto-p.ejecutado),"`"+mdBar(p.presupuesto?p.ejecutado/p.presupuesto*100:0,8)+"`"])
    .concat([["**TOTAL**","**"+DATA.partidas.length+" partidas**","**"+money(bt.tot)+"**","**"+money(bt.com)+"**","**"+money(bt.eje)+"**","**"+money(bt.tot-bt.eje)+"**","`"+mdBar(bt.tot?bt.eje/bt.tot*100:0,8)+"`"]])));
  H2("Cronograma de actividades");
  push(mdTable(["Actividad","Responsable","Inicio","Fin","Días","Avance","Estado"],DATA.actividades.map(a=>[a.nombre,a.responsable||"—",fmtD(a.inicio),fmtD(a.fin),dBetween(a.inicio,a.fin),"`"+mdBar(a.avance,8)+"`",a.estado==="done"?"Completada":a.estado==="progress"?"En curso":"Pendiente"])));
  if(o.mermaid&&DATA.actividades.length){push("### Gantt del cronograma\n");push("```mermaid");push("gantt");
    push("  title Cronograma · "+mmSafe(f.nombre));push("  dateFormat YYYY-MM-DD");push("  axisFormat %d/%m");push("  section Actividades");
    DATA.actividades.forEach((a,i)=>{if(!a.inicio||!a.fin)return;const d=Math.max(1,dBetween(a.inicio,a.fin)),tg=a.estado==="done"?"done":a.estado==="progress"?"active":"crit";
      push("  "+mmSafe(a.nombre)+" :"+tg+", act"+(a.id||i)+", "+a.inicio+", "+d+"d");});push("```\n");}
  H2("EDT / WBS · Ruta crítica (CPM)");
  const rows=hierSort(c.rows);
  push(mdTable(["Concepto","Valor"],[["Fases (agrupadores)",DATA.edt.filter(a=>!a.duracion).length],["Actividades con duración",DATA.edt.filter(a=>a.duracion>0).length],["Actividades críticas",c.critical.length],["Duración total",c.duration+" días"],["Calendario",DATA.config.weekend?"Todos los días":"Solo días hábiles (L–V)"],["Inicio del proyecto",c.start?fmtD(fDate(c.start)):"—"],["Fin del proyecto",c.end?fmtD(fDate(c.end)):"—"]]));
  push("### Estructura de desglose y cálculo\n");
  push(mdTable(["Nivel","Código","Actividad","Responsables","Duración","Dependencias","Inicio","Fin","Holgura","Ruta","Kanban","Etiquetas"],
    rows.map(a=>["L"+a.nivel,a.codigo||"—",(a.nivel?"&nbsp;".repeat(a.nivel*3):"")+(a.isCritical?"**"+a.nombre+"**":a.nombre),(a.responsables||[]).join(", ")||"—",(a.durCalc!=null?a.durCalc:a.duracion)+" d",(a.dependencias||[]).map(d=>"#"+d).join(" ")||"—",a.fechaInicio?fmtD(a.fechaInicio):"—",a.fechaFin?fmtD(a.fechaFin):"—",a.fase?"—":a.holgura+" d",a.isCritical?"🔴 CRÍTICA":"Normal",KB_NAMES[a.kb||"todo"],(a.tags||[]).join(", ")||"—"])));
  if(c.critical.length){push("### 🔴 Secuencia de la ruta crítica\n");
    push(c.critical.slice().sort((a,b)=>pDate(a.fechaInicio)-pDate(b.fechaInicio)).map(a=>"`"+(a.codigo||a.id)+"` **"+a.nombre+"** ("+(a.durCalc||a.duracion)+" d)").join(" → ")+"\n");}
  if(o.mermaid){const lv=rows.filter(a=>!a.fase&&a.fechaInicio&&a.fechaFin);
    if(lv.length){push("### Gantt del EDT\n");push("```mermaid");push("gantt");push("  title EDT · Ruta crítica");push("  dateFormat YYYY-MM-DD");push("  axisFormat %d/%m");
      const byP={};lv.forEach(a=>{let r=a,g=0;while(r.padre!=null&&g++<50){const p=rows.find(x=>x.id===r.padre);if(!p)break;r=p;}const k=r.nombre||"General";(byP[k]=byP[k]||[]).push(a);});
      Object.keys(byP).forEach(k=>{push("  section "+mmSafe(k).slice(0,48));
        byP[k].forEach(a=>{const d=Math.max(1,dBetween(a.fechaInicio,a.fechaFin)),tg=[];if(a.isCritical)tg.push("crit");if(a.kb==="done")tg.push("done");else if(a.kb==="inprogress")tg.push("active");
          push("  "+mmSafe((a.codigo?a.codigo+" ":"")+a.nombre)+" :"+(tg.length?tg.join(", ")+", ":"")+"e"+a.id+", "+a.fechaInicio+", "+d+"d");});});push("```\n");}}
  H2("Diagrama de red del EDT");
  push("Red de precedencias (Fin → Inicio) con **"+nm.list.length+" actividades** en **"+nm.levels+" niveles**. El archivo vectorial completo se descarga desde **EDT / WBS → Red · SVG**.\n");
  push(mdTable(["ID","Código","Actividad","Nivel red","Predecesoras","Sucesoras","Duración","Holgura","Ruta"],
    nm.list.map(a=>{const su=nm.list.filter(x=>(x.dependencias||[]).includes(a.id)).map(x=>x.codigo||("#"+x.id));
      return["#"+a.id,a.codigo||"—",a.nombre,nm.lv[a.id],(a.dependencias||[]).map(d=>{const p=nm.map[d];return p?(p.codigo||("#"+d)):("#"+d);}).join(" ")||"—",su.join(" ")||"—",(a.durCalc||a.duracion)+" d",a.holgura+" d",a.isCritical?"🔴 CRÍTICA":"Normal"];})));
  if(o.mermaid&&nm.list.length){push("### Grafo de la red\n");push("```mermaid");push("flowchart LR");
    nm.list.forEach(a=>push("  N"+a.id+'["'+mmSafe((a.codigo?a.codigo+"<br/>":"")+a.nombre)+"<br/>"+(a.durCalc||a.duracion)+" d · holgura "+a.holgura+' d"]'));
    nm.list.forEach(a=>(a.dependencias||[]).forEach(d=>{if(nm.map[d])push("  N"+d+" --> N"+a.id);}));
    push("  classDef crit fill:#fde0e4,stroke:#e0243c,stroke-width:2px,color:#0d1b2e;");
    push("  classDef norm fill:#dceafe,stroke:#1668e3,stroke-width:1.5px,color:#0d1b2e;");
    const ci=nm.list.filter(a=>a.isCritical).map(a=>"N"+a.id),ni=nm.list.filter(a=>!a.isCritical).map(a=>"N"+a.id);
    if(ci.length)push("  class "+ci.join(",")+" crit;");if(ni.length)push("  class "+ni.join(",")+" norm;");push("```\n");}
  H2("Tablero Kanban");
  const kl=rows.filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0),kn=k=>kl.filter(a=>(a.kb||"todo")===k).length,kp=kl.length?Math.round(kn("done")/kl.length*100):0;
  push(mdTable(["Columna","Actividades","Peso"],[["📋 Por Hacer",kn("todo"),"`"+mdBar(kl.length?kn("todo")/kl.length*100:0,10)+"`"],["🔄 En Progreso",kn("inprogress"),"`"+mdBar(kl.length?kn("inprogress")/kl.length*100:0,10)+"`"],["👀 En Revisión",kn("review"),"`"+mdBar(kl.length?kn("review")/kl.length*100:0,10)+"`"],["✅ Completada",kn("done"),"`"+mdBar(kp,10)+"`"]]));
  push("**Progreso del tablero:** `"+mdBar(kp,20)+"`\n");
  KB_STATES.forEach(k=>{const it=kl.filter(a=>(a.kb||"todo")===k);push("### "+KB_NAMES[k]+" ("+it.length+")\n");
    push(mdTable(["Código","Actividad","Etiquetas","Responsables","Duración","Holgura","Crítica"],it.map(a=>[a.codigo||"—",a.nombre,(a.tags||[]).join(", ")||"—",(a.responsables||[]).join(", ")||"—",(a.durCalc||a.duracion)+" d",a.holgura+" d",a.isCritical?"🔴 SÍ":"No"])));});
  H2("Gestión de riesgos");
  const all=sortedRisks(),act=all.filter(r=>r.activo!==false),cnt=k=>act.filter(r=>riskLevel(r).cls===k).length;
  push(mdTable(["Nivel","Rango de score","Cantidad (activos)"],[["🔴 Crítico","15–25",cnt("c")],["🟠 Alto","9–14",cnt("h")],["🟡 Medio","6–8",cnt("m")],["🟢 Bajo","1–5",cnt("l")]]));
  push("**Exposición total (activos):** "+act.reduce((s,r)=>s+r.prob*r.imp,0)+" puntos  ");
  push("**Registrados:** "+all.length+" · **Inactivos:** "+(all.length-act.length)+" · **Próximo ID:** R-"+pad(riskSeq())+" · **IDs retirados:** "+Math.max(0,(riskSeq()-1)-all.length)+"\n");
  push("> La serie de IDs es acumulativa: al eliminar un riesgo su número se retira permanentemente y el siguiente continúa la secuencia.\n");
  push("### Matriz probabilidad × impacto\n");
  const mr=[];for(let p=5;p>=1;p--){const row=["**P"+p+"**"];
    for(let i=1;i<=5;i++){const ids=all.filter(r=>r.prob===p&&r.imp===i).map(r=>(r.activo===false?"(":"**")+"R-"+pad(r.id)+(r.activo===false?")":"**"));
      row.push((ids.join(" ")||"·")+"<br/>`"+(p*i)+"`");}mr.push(row);}
  push(mdTable(["P \\ I","I1","I2","I3","I4","I5"],mr));
  push("_Negrita = activo · paréntesis = inactivo · número inferior = score P×I._\n");
  push("### Registro detallado\n");
  push(mdTable(["ID","Riesgo","Categoría","P","I","Score","Nivel","Estrategia","Responsable","Causa raíz","Plan de mejora","Estado"],
    all.map(r=>{const Lv=riskLevel(r);return["R-"+pad(r.id),r.riesgo,r.categoria,r.prob,r.imp,Lv.s,Lv.txt,r.estrategia,r.responsable||"—",r.causaRaiz||"—",r.planMejora||"—",r.activo===false?"Inactivo":"Activo"];})));
  H2("Control de cambios");
  push("**Impacto acumulado:** "+money(DATA.cambios.reduce((s,x)=>s+(+x.impactoCosto||0),0))+" · "+DATA.cambios.reduce((s,x)=>s+(+x.impactoTiempo||0),0)+" días  ");
  push("**Aprobadas:** "+DATA.cambios.filter(x=>x.estado==="Aprobada").length+" de "+DATA.cambios.length+"\n");
  push(mdTable(["N° OC","Descripción","Tipo","Impacto costo","Impacto días","Estado","Fecha"],DATA.cambios.map(x=>[x.id,x.descripcion,x.tipo,money(x.impactoCosto),x.impactoTiempo,x.estado,fmtD(x.fecha)])));
  H2("Entregables y documentos");
  push(mdTable(["Código","Entregable","Tipo","Responsable","Fecha","Estado","Avance"],DATA.entregables.map(x=>[x.codigo,x.nombre,x.tipo,x.responsable||"—",fmtD(x.fecha),x.estado,"`"+mdBar(x.avance,8)+"`"])));
  H2("Calendario y días festivos");
  push(mdTable(["Parámetro","Valor"],[["Modo de cálculo",DATA.config.weekend?"Calendario completo":"Solo días hábiles (L–V)"],["Festivos configurados",DATA.config.festivos.length],["Duración resultante del EDT",c.duration+" días"]]));
  push(mdTable(["Fecha","Mes","Festivo"],DATA.config.festivos.slice().sort((a,b)=>a.mes-b.mes||a.dia-b.dia).map(x=>[String(x.dia).padStart(2,"0")+"/"+String(x.mes).padStart(2,"0"),MONTHS[x.mes-1],x.nombre])));
  H2("Alertas activas");
  push(mdTable(["Prioridad","Situación","Detalle","Magnitud"],alertsList().map(a=>[a.t==="bad"?"🔴 Crítica":a.t==="info"?"🔵 Info":"🟠 Advertencia",a.ti,a.d,a.m])));
  H2("Configuración del sistema");
  push(mdTable(["Parámetro","Valor"],[["Moneda",DATA.config.moneda],["Formato de fecha",DATA.config.fecha==="en-US"?"MM/DD/AAAA":"DD/MM/AAAA"],["Tema de interfaz",{light:"Claro",dark:"Oscuro",oled:"Negro OLED"}[DATA.config.theme]||DATA.config.theme],["Calendario",DATA.config.weekend?"Todos los días":"Días hábiles"],["Serie de riesgos · próximo ID","R-"+pad(riskSeq())],["Exportación Markdown · Mermaid",o.mermaid?"Sí":"No"],["Exportación Markdown · JSON",o.json?"Sí":"No"],["Exportación Markdown · Bitácora",o.log?"Sí":"No"],["Almacenamiento","localStorage · clave "+KEY],["Versión","Flow Plan V1.0.1 · CAQJ"]]));
  H2("Notas y tareas");
  push("_"+DATA.notas.length+" registros · "+DATA.notas.filter(n=>!n.completada).length+" abiertos · "+DATA.notas.filter(n=>n.completada).length+" cerrados._\n");
  push(mdTable(["Tipo","Título","Contenido","Escrita","Actualizada","Recordatorio","Estado","Etiquetas"],DATA.notas.slice().sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).map(n=>[n.tipo==="tarea"?"Tarea":"Nota",n.titulo,n.contenido||"—",noteStamp(n.createdAt),noteStamp(n.updatedAt),n.reminder?noteStamp(n.reminder):"—",n.completada?"Cerrada":"Abierta",(n.tags||[]).join(", ")||"—"])));
  if(o.log){H2("Anexo A · Bitácora del sistema");push("_Últimos "+Math.min(DATA.log.length,120)+" eventos de "+DATA.log.length+" totales._\n");
    push(mdTable(["Fecha y hora","Evento"],DATA.log.slice(0,120).map(l=>[new Date(l.fecha).toLocaleString(DATA.config.fecha||"es-ES"),l.mensaje])));}
  if(o.json){H2("Anexo B · Datos crudos del proyecto (JSON)");push("_Estado completo del proyecto. Puede reimportarse con el botón **Importar** de la barra superior sin pérdida de información._\n");
    push("```json");push(JSON.stringify(DATA,null,2));push("```\n");}
  push("\n---\n");
  push("**Flow Plan V1.0.1** · Gestión Integral de Proyectos  ");
  push("Documento generado el "+now.toLocaleString(DATA.config.fecha||"es-ES")+" · **CAQJ**");
  return L.join("\n");
}
const mdFilename=()=>"Proyecto_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+".md";
function renderMdStats(){const el=document.getElementById("mdStats");if(!el)return;
try{const md=buildMarkdown(),b=new Blob([md]).size,kb=b<1048576?(b/1024).toFixed(1)+" KB":(b/1048576).toFixed(2)+" MB";
el.innerHTML='<span class="md-stat">📄 Tamaño <b>'+kb+'</b></span><span class="md-stat">🧾 Líneas <b>'+md.split("\n").length.toLocaleString("es-ES")+'</b></span><span class="md-stat">📚 Secciones <b>'+(md.match(/^## /gm)||[]).length+'</b></span><span class="md-stat">📊 Tablas <b>'+(md.match(/^\|---/gm)||[]).length+'</b></span><span class="md-stat">🧬 Nodos EDT <b>'+DATA.edt.length+'</b></span>';}
catch(e){el.innerHTML='<span class="md-stat">⚠️ No se pudo calcular el documento</span>';}}
function exportMarkdown(){try{const md=buildMarkdown();downloadBlob(md,"text/markdown;charset=utf-8",mdFilename());
addLog("Proyecto exportado a Markdown ("+(new Blob([md]).size/1024).toFixed(1)+" KB)");saveData(true);renderMdStats();
toast("Markdown descargado · listo para Joplin","ok");}catch(e){console.error(e);toast("No se pudo generar el Markdown: "+e.message,"bad");}}
async function copyMarkdown(){try{const md=buildMarkdown();
if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(md);
else{const ta=document.createElement("textarea");ta.value=md;ta.style.position="fixed";ta.style.left="-9999px";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
addLog("Markdown copiado al portapapeles");saveData(true);toast("Markdown copiado al portapapeles","ok");}catch(e){toast("No se pudo copiar: "+e.message,"bad");}}
function previewMarkdown(){try{const md=buildMarkdown(),b=new Blob([md]).size,kb=b<1048576?(b/1024).toFixed(1)+" KB":(b/1048576).toFixed(2)+" MB";
openModal("📝 Vista previa · Markdown",'<div class="md-head"><span class="md-tag">'+esc(mdFilename())+'</span><span class="md-tag">'+kb+'</span><span class="md-tag">'+md.split("\n").length.toLocaleString("es-ES")+' líneas</span><span class="md-tag">'+(md.match(/^## /gm)||[]).length+' secciones</span></div><div class="note" style="margin-top:0;margin-bottom:12px">Documento completo del proyecto, compatible con Joplin. Usa <b>Descargar</b> o <b>Copiar</b>.</div><pre class="md-pre">'+esc(md)+'</pre><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn btn-c btn-sm" onclick="copyMarkdown()">📋 Copiar todo</button></div>',()=>{exportMarkdown();return true;},true);
const sv=document.getElementById("mSave");if(sv)sv.textContent="📥 Descargar .md";}catch(e){toast("No se pudo generar la vista previa: "+e.message,"bad");}}

/* ══════════════════════════════════════════════════════════
   PDF · informe vectorial nativo
   ══════════════════════════════════════════════════════════ */
function openPdfModal(){document.getElementById("pdfModal").classList.add("on");}
function closePdfModal(){document.getElementById("pdfModal").classList.remove("on");}
function pickOrient(o){orient=o;document.getElementById("orP").classList.toggle("on",o==="portrait");document.getElementById("orL").classList.toggle("on",o==="landscape");}
function runPDF(){closePdfModal();setTimeout(()=>makePDF(orient),120);}
async function makePDF(o){
  const scrim=document.getElementById("pdfRun"),msg=document.getElementById("pdfMsg"),sub=document.getElementById("pdfSub"),bar=document.getElementById("pdfBar");
  if(!window.jspdf||!window.jspdf.jsPDF){toast("jsPDF no se cargó. Revisa tu conexión.","bad");return;}
  scrim.classList.add("on");bar.style.width="5%";msg.textContent="Generando informe…";sub.textContent="Preparando documento";
  let doc=null,ok=0,fail=0;const fails=[];
  try{
    const land=o==="landscape";doc=new window.jspdf.jsPDF({orientation:land?"l":"p",unit:"mm",format:"a4",compress:true});
    const PW=land?297:210,PH=land?210:297,M=12,CW=PW-M*2,HEAD=17,TOP=HEAD+8,BOT=PH-14;
    let y=TOP,section="Portada";
    const NAVY=[13,27,46],BLUE=[22,104,227],CYAN=[0,190,235],INK=[38,52,72],MUT=[122,140,164],LINE=[214,224,238],ZEB=[246,249,253],
      GREEN=[0,150,95],AMBER=[214,130,0],RED=[214,36,54],VIO=[140,70,220],TEAL=[8,145,178],LIME=[120,170,40];
    const F=(s,z,c)=>{doc.setFont("helvetica",s);doc.setFontSize(z);if(c)doc.setTextColor(c[0],c[1],c[2]);};
    const FC=c=>doc.setFillColor(c[0],c[1],c[2]),DC=c=>doc.setDrawColor(c[0],c[1],c[2]);
    const dash=(a,b)=>{try{doc.setLineDashPattern(a||[],b||0);}catch(e){}};
    const header=t=>{FC(NAVY);doc.rect(0,0,PW,HEAD,"F");FC(CYAN);doc.rect(0,HEAD,PW,1.1,"F");
      F("bold",11.5,[255,255,255]);doc.text(String(t),M,11.2);F("normal",7.6,[150,185,215]);
      doc.text(DATA.ficha.codigo+" · "+String(DATA.ficha.nombre).slice(0,52),PW-M,11.2,{align:"right"});y=TOP;};
    const page=t=>{doc.addPage();section=t||section;header(section);};
    const need=(h,cb)=>{if(y+h>BOT){page(section+" · continuación");if(cb)cb();}};
    const para=(t,z,c,s)=>{F(s||"normal",z||9,c||INK);doc.splitTextToSize(String(t==null?"":t),CW).forEach(l=>{need(5);doc.text(l,M,y);y+=4.4;});y+=1.6;};
    const gap=h=>{y+=h||4;};
    const rule=()=>{need(4);DC(LINE);doc.setLineWidth(.3);doc.line(M,y,M+CW,y);y+=4;};
    const sub2=t=>{need(10);F("bold",9.6,BLUE);doc.text(String(t).toUpperCase(),M,y+3);y+=7;};
    const tiles=(items,per)=>{const g=4,tw=(CW-g*(per-1))/per,th=23;
      for(let i=0;i<items.length;i+=per){need(th+g);
        items.slice(i,i+per).forEach((it,j)=>{const x=M+j*(tw+g),col=it.color||BLUE;
          FC(ZEB);doc.roundedRect(x,y,tw,th,2,2,"F");FC(col);doc.roundedRect(x,y,tw,1.7,1,1,"F");
          F("bold",6.6,MUT);doc.text(String(it.label).toUpperCase(),x+3.2,y+7.4);
          F("bold",14.5,NAVY);doc.text(String(it.value),x+3.2,y+15.4);
          F("normal",6.5,[92,110,134]);doc.text(doc.splitTextToSize(String(it.sub||""),tw-6.4)[0]||"",x+3.2,y+19.8);});
        y+=th+g;}gap(2);};
    const table=(cols,rows,opts)=>{opts=opts||{};
      if(!rows.length){para(opts.empty||"Sin registros para esta sección.",9,MUT,"italic");return;}
      const fr=cols.reduce((s,c)=>s+c.w,0),wid=cols.map(c=>CW*c.w/fr);
      const dh=()=>{need(9);FC(BLUE);doc.roundedRect(M,y,CW,8,1.4,1.4,"F");F("bold",7.1,[255,255,255]);
        let x=M;cols.forEach((c,i)=>{doc.text(String(c.label).toUpperCase(),x+2.4,y+5.2);x+=wid[i];});y+=9.4;};
      dh();
      rows.forEach((r,ri)=>{const cells=cols.map((c,i)=>{const raw=c.get?c.get(r,ri):r[c.key];
        return doc.splitTextToSize(String(raw==null||raw===""?"—":raw),Math.max(6,wid[i]-4.8)).slice(0,5);});
        const rh=Math.max(6.4,Math.max.apply(null,cells.map(c=>c.length))*3.5+3.2);need(rh,dh);
        if(ri%2===0){FC(ZEB);doc.rect(M,y,CW,rh,"F");}
        if(opts.accent){const a=opts.accent(r);if(a){FC(a);doc.rect(M,y,1.3,rh,"F");}}
        let x=M;cells.forEach((ls,i)=>{const c=cols[i];F(c.bold?"bold":"normal",7.5,c.color?c.color(r,ri):INK);
          ls.forEach((l,li)=>doc.text(l,c.align==="right"?x+wid[i]-2.4:x+2.4,y+4.4+li*3.5,c.align==="right"?{align:"right"}:undefined));x+=wid[i];});
        DC(LINE);doc.setLineWidth(.2);doc.line(M,y+rh,M+CW,y+rh);y+=rh;});gap(5);};
    const panel=(h,title,st)=>{need(h+4);FC([255,255,255]);DC(LINE);doc.setLineWidth(.35);
      doc.roundedRect(M,y,CW,h,2.2,2.2,"FD");FC(BLUE);doc.roundedRect(M,y,2.2,h,1.1,1.1,"F");
      F("bold",9.4,NAVY);doc.text(String(title),M+5.5,y+7);
      if(st){F("normal",7.2,MUT);doc.text(String(st),M+5.5,y+11.6);}
      return{x:M+5.5,y0:y,w:CW-11,h,top:y+(st?15:10),bottom:y+h-4};};
    const legend=(items,cx,ly)=>{F("normal",7.2,INK);const sw=5.4,gx=6,pd=2.4;
      let tot=0;items.forEach(i=>{tot+=sw+pd+doc.getTextWidth(i.name)+gx;});tot-=gx;let x=cx-tot/2;
      items.forEach(i=>{FC(i.color);doc.roundedRect(x,ly-2.6,sw,2.6,.8,.8,"F");
        if(i.dash){DC([255,255,255]);doc.setLineWidth(.4);dash([.9,.7]);doc.line(x+.8,ly-1.3,x+sw-.8,ly-1.3);dash();}
        F("normal",7.2,INK);doc.text(i.name,x+sw+pd,ly);x+=sw+pd+doc.getTextWidth(i.name)+gx;});};
    const vLine=cfg=>{const H=cfg.height||76,p=panel(H,cfg.title,cfg.subtitle),labels=cfg.labels||[],
      series=(cfg.series||[]).filter(s=>s.data&&s.data.length),vals=[];
      series.forEach(s=>s.data.forEach(v=>{if(isFinite(v))vals.push(v);}));
      if(!labels.length||!vals.length){F("italic",8.5,MUT);doc.text("Sin datos suficientes para graficar",p.x+p.w/2,p.top+18,{align:"center"});y=p.y0+H+6;return;}
      const pl=22,pr=6,pb=15,px=p.x+pl,pw=p.w-pl-pr,py=p.top+2,ph=p.bottom-pb-py;
      let lo=cfg.yMin,hi=cfg.yMax;
      if(lo==null||hi==null){const mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals),pd=(mx-mn)*.16||Math.abs(mx)*.12||1;lo=cfg.zeroBased?0:mn-pd;hi=mx+pd;}
      if(!(hi>lo))hi=lo+1;
      const Y=v=>py+ph*(1-(v-lo)/(hi-lo)),n=labels.length,X=i=>n>1?px+pw*i/(n-1):px+pw/2;
      DC(LINE);doc.setLineWidth(.25);
      for(let i=0;i<=4;i++){const yy=py+ph*i/4;doc.line(px,yy,px+pw,yy);F("normal",6.2,MUT);
        const v=hi-(hi-lo)*i/4;doc.text(cfg.yFormat?cfg.yFormat(v):String(Math.round(v)),px-2,yy+1.4,{align:"right"});}
      const st=Math.max(1,Math.ceil(n/8));F("normal",6.2,[92,110,134]);
      labels.forEach((l,i)=>{if(i%st===0||i===n-1)doc.text(String(l),X(i),py+ph+5,{align:"center"});});
      DC([176,192,214]);doc.setLineWidth(.4);doc.line(px,py,px,py+ph);doc.line(px,py+ph,px+pw,py+ph);
      if(cfg.refLine&&cfg.refLine.value>=lo&&cfg.refLine.value<=hi){const yy=Y(cfg.refLine.value);
        DC(GREEN);doc.setLineWidth(.5);dash([1.4,1]);doc.line(px,yy,px+pw,yy);dash();
        F("bold",5.8,[255,255,255]);const t=cfg.refLine.label||"",tw=doc.getTextWidth(t)+4;
        FC(GREEN);doc.roundedRect(px+pw-tw-1,yy-4.4,tw,3.6,1,1,"F");doc.text(t,px+pw-tw/2-1,yy-1.8,{align:"center"});}
      series.forEach(s=>{const pts=s.data.map((v,i)=>({x:X(i),y:Y(isFinite(v)?v:lo)}));
        if(s.fill&&pts.length>1){try{const base=py+ph,dl=[[0,pts[0].y-base]];
          for(let i=1;i<pts.length;i++)dl.push([pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y]);
          dl.push([0,base-pts[pts.length-1].y]);
          FC([Math.round(255-(255-s.color[0])*.16),Math.round(255-(255-s.color[1])*.16),Math.round(255-(255-s.color[2])*.16)]);
          doc.lines(dl,pts[0].x,base,[1,1],"F",true);}catch(e){}}
        DC(s.color);doc.setLineWidth(.85);if(s.dash)dash([1.6,1.1]);
        for(let i=1;i<pts.length;i++)doc.line(pts[i-1].x,pts[i-1].y,pts[i].x,pts[i].y);dash();
        FC(s.color);pts.forEach(pt=>doc.circle(pt.x,pt.y,.95,"F"));
        DC([255,255,255]);doc.setLineWidth(.3);pts.forEach(pt=>doc.circle(pt.x,pt.y,.95,"S"));});
      legend(series.map(s=>({name:s.name,color:s.color,dash:s.dash})),p.x+p.w/2,p.bottom-1.5);y=p.y0+H+6;};
    const vDonut=cfg=>{const H=cfg.height||74,p=panel(H,cfg.title,cfg.subtitle),
      items=(cfg.items||[]).filter(i=>isFinite(i.value)&&i.value>0),tot=items.reduce((s,i)=>s+i.value,0);
      if(tot<=0){F("italic",8.5,MUT);doc.text("Sin presupuesto cargado",p.x+p.w/2,p.top+18,{align:"center"});y=p.y0+H+6;return;}
      const cx=p.x+p.w*.24,cy=(p.top+p.bottom)/2,R=Math.min((p.bottom-p.top)/2-2,26),r=R*.62;
      let a0=-Math.PI/2,drew=false;
      items.forEach(it=>{const a1=a0+Math.PI*2*it.value/tot;
        try{const steps=Math.max(8,Math.ceil((a1-a0)/(Math.PI/40))),pts=[];
          for(let i=0;i<=steps;i++){const a=a0+(a1-a0)*i/steps;pts.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}
          for(let i=steps;i>=0;i--){const a=a0+(a1-a0)*i/steps;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
          const dl=[];for(let i=1;i<pts.length;i++)dl.push([pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]]);
          FC(it.color);DC([255,255,255]);doc.setLineWidth(.6);doc.lines(dl,pts[0][0],pts[0][1],[1,1],"DF",true);drew=true;}catch(e){}
        a0=a1;});
      if(!drew){let bx=p.x+2;const bw=p.w-4;items.forEach(it=>{const w=bw*it.value/tot;FC(it.color);doc.rect(bx,cy-5,w,10,"F");bx+=w;});}
      F("bold",17,NAVY);doc.text(cfg.centerValue||"",cx,cy+1,{align:"center"});
      F("bold",6,MUT);doc.text(cfg.centerLabel||"",cx,cy+6,{align:"center"});
      const lx=p.x+p.w*.5;let ly=p.top+8;
      items.forEach(it=>{FC(it.color);doc.roundedRect(lx,ly-3.4,4.6,4.6,1,1,"F");
        F("bold",8,NAVY);doc.text(it.label,lx+7,ly);F("normal",7,[92,110,134]);
        doc.text(money(it.value)+"   ·   "+(it.value/tot*100).toFixed(1)+"%",lx+7,ly+4.6);ly+=13;});
      y=p.y0+H+6;};
    const vBars=cfg=>{const labels=cfg.labels||[],series=(cfg.series||[]).filter(s=>s.data&&s.data.length),H=cfg.height||70,p=panel(H,cfg.title,cfg.subtitle);
      if(!labels.length||!series.length){F("italic",8.5,MUT);doc.text("Sin datos para graficar",p.x+p.w/2,p.top+18,{align:"center"});y=p.y0+H+6;return;}
      const pl=14,pr=5,pb=17,px=p.x+pl,pw=p.w-pl-pr,py=p.top+3,ph=p.bottom-pb-py;
      let mx=1;series.forEach(s=>s.data.forEach(v=>{if(isFinite(v))mx=Math.max(mx,v);}));
      const sv=Math.max(1,Math.ceil(mx/4)),top=sv*4,Y=v=>py+ph*(1-v/top);
      DC(LINE);doc.setLineWidth(.25);
      for(let i=0;i<=4;i++){const yy=py+ph*i/4;doc.line(px,yy,px+pw,yy);F("normal",6.2,MUT);doc.text(String(top-sv*i),px-2,yy+1.4,{align:"right"});}
      DC([176,192,214]);doc.setLineWidth(.4);doc.line(px,py,px,py+ph);doc.line(px,py+ph,px+pw,py+ph);
      const slot=pw/labels.length,bw=Math.min(11,Math.max(3.4,(slot-5)/(series.length+.5))),grp=series.length*bw+(series.length-1)*1.6;
      labels.forEach((lab,g)=>{const base=px+slot*g+slot/2-grp/2;
        series.forEach((s,si)=>{const v=isFinite(s.data[g])?s.data[g]:0,x=base+si*(bw+1.6),yy=Y(v),bh=Math.max(.8,py+ph-yy);
          FC(s.color);doc.roundedRect(x,yy,bw,bh,.9,.9,"F");F("bold",5.8,bh>5?[255,255,255]:INK);
          doc.text(String(v),x+bw/2,bh>5?yy+3.4:yy-1.2,{align:"center"});});
        F("normal",6.2,[92,110,134]);doc.text(doc.splitTextToSize(String(lab),slot-2)[0]||String(lab),px+slot*g+slot/2,py+ph+5,{align:"center"});});
      legend(series.map(s=>({name:s.name,color:s.color})),p.x+p.w/2,p.bottom-1.5);y=p.y0+H+6;};
    const vGantt=rows=>{const list=rows.filter(a=>(a.durCalc||a.duracion||0)>0&&a.fechaInicio&&a.fechaFin).sort((a,b)=>pDate(a.fechaInicio)-pDate(b.fechaInicio));
      if(!list.length){para("Sin actividades con duración para graficar.",9,MUT,"italic");return;}
      const ts=[];list.forEach(a=>ts.push(pDate(a.fechaInicio).getTime(),pDate(a.fechaFin).getTime()));
      const min=new Date(Math.min.apply(null,ts)),max=new Date(Math.max.apply(null,ts));let span=(max-min)/864e5+1;if(!(span>0))span=1;
      const LW=Math.min(56,CW*.3),TW=CW-LW,RH=7;let pos={};
      const axis=()=>{need(13);pos={};F("bold",6.2,MUT);
        for(let i=0;i<=5;i++){const d=new Date(min);d.setDate(d.getDate()+Math.round(span*i/5));
          doc.text(d.toLocaleDateString(DATA.config.fecha||"es-ES",{day:"2-digit",month:"short"}),M+LW+TW*i/5,y,{align:i===0?"left":i===5?"right":"center"});}
        y+=4;DC(LINE);doc.setLineWidth(.3);doc.line(M+LW,y,M+CW,y);y+=2;};
      sub2("Gantt EDT · rojo = ruta crítica · verde punteado = fase");axis();const placed=[];
      list.forEach((a,i)=>{need(RH,axis);const cy=y+RH/2;
        if(i%2===0){FC(ZEB);doc.rect(M,y-.5,CW,RH,"F");}
        F(a.nivel===0?"bold":"normal",6.6,INK);
        const lab="  ".repeat(a.nivel||0)+(a.codigo||"")+" "+a.nombre;
        doc.text(doc.splitTextToSize(lab,LW-4)[0]||lab,M+1,cy+1);
        FC([234,240,248]);doc.roundedRect(M+LW,y+.6,TW,RH-2.4,1,1,"F");
        const off=(pDate(a.fechaInicio)-min)/864e5,dur=Math.max(1,(pDate(a.fechaFin)-pDate(a.fechaInicio))/864e5+1);
        const bx=M+LW+off/span*TW,bw=Math.max(1.8,dur/span*TW);pos[a.id]={x:bx,y:cy,w:bw,a};placed.push(a);
        if(a.fase){DC(GREEN);doc.setLineWidth(.9);dash([1.8,1.2]);doc.line(bx,cy,bx+bw,cy);dash();
          FC(GREEN);doc.circle(bx,cy,.9,"F");doc.circle(bx+bw,cy,.9,"F");}
        else{FC(a.isCritical?RED:BLUE);doc.roundedRect(bx,y+1,bw,RH-3.2,1,1,"F");
          if(bw>9){F("bold",5.4,[255,255,255]);doc.text((a.durCalc||a.duracion)+"d",bx+bw/2,cy+1,{align:"center"});}
          if(a.isCritical){FC(RED);doc.circle(bx-1.6,cy,.7,"F");}}
        y+=RH;});
      placed.forEach(a=>(a.dependencias||[]).forEach(dp=>{const s=pos[dp],t=pos[a.id];if(!s||!t)return;
        const crit=a.isCritical&&s.a.isCritical;DC(crit?RED:[130,150,172]);doc.setLineWidth(crit?.5:.35);
        const sx=s.x+s.w,sy=s.y,ex=t.x,ey=t.y,mx=sx+Math.min(4,Math.max(1.6,(ex-sx)/2));
        if(Math.abs(ey-sy)<1)doc.line(sx,sy,ex-1.4,ey);else{doc.line(sx,sy,mx,sy);doc.line(mx,sy,mx,ey);doc.line(mx,ey,ex-1.4,ey);}
        FC(crit?RED:[130,150,172]);try{doc.triangle(ex,ey,ex-1.5,ey-.8,ex-1.5,ey+.8,"F");}catch(e){}}));
      gap(5);};

    /* Portada */
    msg.textContent="Portada";sub.textContent=DATA.ficha.nombre;bar.style.width="12%";
    const bh=land?82:104;
    FC(NAVY);doc.rect(0,0,PW,bh,"F");FC([19,39,67]);doc.rect(0,0,PW*.42,bh,"F");
    FC(CYAN);doc.rect(0,bh,PW,1.8,"F");FC([0,224,138]);doc.rect(0,bh+1.8,PW*.3,.9,"F");
    F("bold",8,[0,212,255]);doc.text("PROJECTHUB ULTIMATE  ·  CAQJ",M,20);
    F("bold",land?25:29,[255,255,255]);doc.text("INFORME EJECUTIVO",M,land?36:42);
    F("bold",land?13:15,[125,216,255]);doc.text("DE GESTIÓN DE PROYECTO",M,land?47:55);
    F("normal",11,[228,238,248]);doc.splitTextToSize(String(DATA.ficha.nombre),CW).slice(0,2).forEach((l,i)=>doc.text(l,M,(land?60:72)+i*6));
    F("bold",9,[0,212,255]);doc.text("Código "+DATA.ficha.codigo,M,bh-9);
    F("normal",8,[150,185,215]);doc.text(new Date().toLocaleString(DATA.config.fecha||"es-ES"),PW-M,bh-9,{align:"right"});
    y=bh+14;
    const c0=computeCPM(),e0=evm(),bt0=budgetTotals();
    const meta=[["Cliente",DATA.ficha.cliente],["Contratista",DATA.ficha.contratista],["Interventor",DATA.ficha.interventor],["Contrato",DATA.ficha.contrato],["Ubicación",DATA.ficha.ubicacion],["Ciudad / País",DATA.ficha.ciudad+" · "+DATA.ficha.pais],["Director",DATA.ficha.director],["Contacto",DATA.ficha.email+" · "+DATA.ficha.telefono],["Inicio contractual",fmtD(DATA.ficha.fechaInicio)],["Fin contractual",fmtD(DATA.ficha.fechaFin)],["Estado",DATA.ficha.estado],["Fase",DATA.ficha.fase],["Presupuesto",money(DATA.ficha.presupuesto)+" "+DATA.ficha.moneda],["Duración EDT (CPM)",c0.duration+" días · "+(DATA.config.weekend?"calendario":"días hábiles")]];
    const cw=CW/2-3;
    meta.forEach((m,i)=>{const cx=M+(i%2)*(cw+6);if(i%2===0)need(12);
      F("bold",6.6,MUT);doc.text(String(m[0]).toUpperCase(),cx,y);F("normal",9,INK);
      doc.text(doc.splitTextToSize(String(m[1]||"—"),cw)[0]||"—",cx,y+4.6);if(i%2===1||i===meta.length-1)y+=11.5;});
    gap(3);rule();sub2("Objeto del contrato");para(DATA.ficha.objeto,9,INK);
    if(DATA.ficha.descripcion){sub2("Descripción");para(DATA.ficha.descripcion,9,INK);}
    const av0=e0.BAC?e0.EV/e0.BAC*100:0;
    tiles([{label:"Equipo",value:DATA.equipo.length,sub:"Miembros registrados",color:VIO},
      {label:"Hitos",value:DATA.hitos.length,sub:DATA.hitos.filter(h=>h.avance>=100).length+" cumplidos",color:BLUE},
      {label:"Entregables",value:DATA.entregables.length,sub:DATA.entregables.filter(x=>x.estado==="Aprobado").length+" aprobados",color:TEAL},
      {label:"Actividades EDT",value:DATA.edt.length,sub:c0.critical.length+" en ruta crítica",color:GREEN},
      {label:"Riesgos activos",value:DATA.riesgos.filter(r=>r.activo!==false).length,sub:"Siguiente R-"+pad(riskSeq()),color:RED},
      {label:"Órdenes de cambio",value:DATA.cambios.length,sub:DATA.cambios.filter(x=>x.estado==="Aprobada").length+" aprobadas",color:AMBER},
      {label:"Avance físico",value:av0.toFixed(1)+"%",sub:"SPI "+e0.SPI.toFixed(3)+" · CPI "+e0.CPI.toFixed(3),color:BLUE},
      {label:"Festivos",value:DATA.config.festivos.length,sub:DATA.config.weekend?"Calendario completo":"Días hábiles",color:LIME}],4);
    need(10);F("italic",7.6,MUT);doc.text("Informe vectorial · Orientación "+(land?"horizontal":"vertical")+" · Flow Plan V1.0.1",M,PH-9);
    ok++;

    const steps=[
      ["Resumen Ejecutivo",()=>{const tot=dBetween(DATA.ficha.fechaInicio,DATA.ficha.fechaFin),pass=dBetween(DATA.ficha.fechaInicio,today()),tp=tot?pass/tot*100:0,av=e0.BAC?e0.EV/e0.BAC*100:0;
        tiles([{label:"SPI · Cronograma",value:e0.SPI.toFixed(3),sub:e0.SPI>=1?"Al día":"Retrasado",color:e0.SPI>=1?GREEN:RED},
          {label:"CPI · Costo",value:e0.CPI.toFixed(3),sub:e0.CPI>=1?"Eficiente":"Sobrecosto",color:e0.CPI>=1?GREEN:RED},
          {label:"Avance físico",value:av.toFixed(1)+"%",sub:"Tiempo "+tp.toFixed(1)+"%",color:av>=tp?GREEN:AMBER},
          {label:"EAC · Pronóstico",value:compact(e0.EAC),sub:e0.EAC<=e0.BAC?"En presupuesto":"Excede",color:e0.EAC<=e0.BAC?GREEN:RED},
          {label:"Presupuesto",value:compact(e0.BAC),sub:DATA.ficha.moneda,color:BLUE},
          {label:"Saldo",value:compact(bt0.tot-bt0.eje),sub:"Disponible",color:TEAL}],3);
        sub2("Indicadores de valor ganado");
        table([{label:"Indicador",key:"k",w:1.1,bold:true},{label:"Valor",key:"v",w:1,align:"right",bold:true},{label:"Descripción",key:"d",w:2.4}],
          [["BAC",money(e0.BAC),"Presupuesto al cierre"],["PV",money(e0.PV),"Valor planificado acumulado"],["EV",money(e0.EV),"Valor ganado acumulado"],["AC",money(e0.AC),"Costo real acumulado"],["SV",money(e0.SV),"Variación de cronograma"],["CV",money(e0.CV),"Variación de costo"],["SPI",e0.SPI.toFixed(3),"Índice de cronograma"],["CPI",e0.CPI.toFixed(3),"Índice de costo"],["EAC",money(e0.EAC),"Estimación al cierre"],["ETC",money(e0.ETC),"Costo por terminar"],["VAC",money(e0.VAC),"Variación al cierre"],["TCPI",e0.TCPI.toFixed(3),"Índice para cumplir"]].map(r=>({k:r[0],v:r[1],d:r[2]})));
        sub2("Alertas activas");const al=alertsList();
        table([{label:"Tipo",key:"t",w:.7,bold:true,color:r=>r.t==="bad"?RED:r.t==="info"?TEAL:AMBER},{label:"Situación",key:"ti",w:2.6},{label:"Detalle",key:"d",w:2.4},{label:"Magnitud",key:"m",w:1,align:"right",bold:true}],
          al.slice(0,14),{empty:"Sin alertas activas: el proyecto está bajo control.",accent:r=>r.t==="bad"?RED:r.t==="info"?TEAL:AMBER});}],
      ["Equipo del Proyecto",()=>{const ts=teamStats();
        tiles([{label:"Miembros",value:DATA.equipo.length,sub:"Registrados en ficha",color:VIO},
          {label:"Roles distintos",value:ts.roles.length,sub:"Especialidades",color:BLUE},
          {label:"Responsables EDT",value:Object.keys(ts.per).length,sub:"Con actividades",color:TEAL},
          {label:"Actividades con dueño",value:ts.leaves,sub:"Hojas del EDT",color:GREEN}],4);
        if(DATA.ficha.director)para("Dirección: "+DATA.ficha.director+"  ·  "+(DATA.ficha.email||"—")+"  ·  "+(DATA.ficha.telefono||"—"),8.8,MUT);
        if(DATA.equipo.length){sub2("Integrantes");const per=3,g=4,tw=(CW-g*(per-1))/per,th=22,pals=[VIO,BLUE,TEAL,GREEN,AMBER,RED];
          for(let i=0;i<DATA.equipo.length;i+=per){need(th+g);
            DATA.equipo.slice(i,i+per).forEach((m,j)=>{const x=M+j*(tw+g),col=pals[(i+j)%pals.length];
              FC(ZEB);DC(LINE);doc.setLineWidth(.3);doc.roundedRect(x,y,tw,th,2,2,"FD");
              FC(col);doc.circle(x+9,y+9,5.2,"F");F("bold",7.4,[255,255,255]);doc.text(initials(m.nombre||"?"),x+9,y+10.4,{align:"center"});
              F("bold",8.2,NAVY);doc.text(doc.splitTextToSize(m.nombre||"—",tw-20)[0]||"—",x+17,y+7.6);
              F("normal",6.8,[92,110,134]);doc.text(doc.splitTextToSize(m.rol||"—",tw-20)[0]||"—",x+17,y+12);
              F("normal",6.4,MUT);doc.text(doc.splitTextToSize(m.email||"—",tw-8)[0]||"—",x+4,y+18.4);
              const st=ts.per[Object.keys(ts.per).find(n=>n.toLowerCase()===String(m.nombre).trim().toLowerCase())];
              if(st){F("bold",6.4,col);doc.text(st.n+" act. · "+st.c+" críticas",x+tw-4,y+18.4,{align:"right"});}});
            y+=th+g;}gap(2);}
        vBars({title:"Carga de trabajo por responsable",subtitle:ts.leaves+" actividades EDT · total y ruta crítica",labels:Object.keys(ts.per),height:land?66:74,
          series:[{name:"Total actividades",color:BLUE,data:Object.keys(ts.per).map(k=>ts.per[k].n)},{name:"En ruta crítica",color:RED,data:Object.keys(ts.per).map(k=>ts.per[k].c)}]});
        sub2("Detalle del equipo");
        table([{label:"#",key:"n",w:.35,bold:true},{label:"Nombre",key:"nombre",w:1.9,bold:true},{label:"Rol / Cargo",key:"rol",w:1.7},{label:"Correo",key:"email",w:2.1},{label:"Actividades",key:"act",w:.8,align:"right",bold:true},{label:"Críticas",key:"crit",w:.7,align:"right",bold:true,color:r=>r.crit>0?RED:MUT},{label:"Días",key:"dias",w:.7,align:"right"}],
          ts.members,{empty:"Sin integrantes registrados.",accent:r=>r.crit>0?RED:VIO});
        if(ts.externos.length){sub2("Colaboradores del EDT no registrados en ficha");
          table([{label:"Responsable",key:"nombre",w:2.2,bold:true},{label:"Actividades",key:"act",w:.9,align:"right",bold:true},{label:"Críticas",key:"crit",w:.9,align:"right",bold:true,color:r=>r.crit>0?RED:MUT},{label:"Días",key:"dias",w:.9,align:"right"},{label:"Origen",key:"o",w:1.4}],
            ts.externos.map(x=>({nombre:x.nombre,act:x.act,crit:x.crit,dias:x.dias,o:"Actividades EDT"})),{accent:()=>AMBER});}
        sub2("Distribución de responsabilidad");
        table([{label:"Responsable",key:"nombre",w:2.2,bold:true},{label:"Actividades",key:"act",w:.9,align:"right"},{label:"% del total",key:"pct",w:1,align:"right",bold:true},{label:"En ruta crítica",key:"crit",w:1.1,align:"right",color:r=>r.crit>0?RED:MUT},{label:"Días de trabajo",key:"dias",w:1.2,align:"right"}],ts.dist,{empty:"Sin responsables asignados en el EDT."});}],
      ["Curva S · Valor Ganado",()=>{
        vLine({title:"Curva S · Valor Ganado acumulado",subtitle:"PV planificado · EV ganado · AC costo real",labels:DATA.curvaS.map(x=>x.mes),zeroBased:true,height:land?70:82,yFormat:v=>compact(v),
          series:[{name:"PV · Planificado",color:BLUE,fill:true,data:DATA.curvaS.map(x=>+x.pv||0)},{name:"EV · Ganado",color:GREEN,fill:true,data:DATA.curvaS.map(x=>+x.ev||0)},{name:"AC · Costo real",color:AMBER,dash:true,data:DATA.curvaS.map(x=>+x.ac||0)}]});
        const b=idxBounds();
        vLine({title:"Desempeño · SPI y CPI",subtitle:"Escala adaptativa · meta 1.00",labels:b.d.map(x=>x.m),yMin:b.lo,yMax:b.hi,height:land?66:78,yFormat:v=>v.toFixed(2),refLine:{value:1,label:"Meta 1.00"},
          series:[{name:"SPI · Cronograma",color:BLUE,fill:true,data:b.d.map(x=>x.spi)},{name:"CPI · Costo",color:VIO,fill:true,data:b.d.map(x=>x.cpi)}]});
        sub2("Serie mensual y variaciones");
        table([{label:"Mes",key:"mes",w:1,bold:true},{label:"PV",key:"pv",w:1.1,align:"right"},{label:"EV",key:"ev",w:1.1,align:"right"},{label:"AC",key:"ac",w:1.1,align:"right"},{label:"SV",key:"sv",w:1,align:"right",color:r=>r.sv<0?RED:GREEN},{label:"CV",key:"cv",w:1,align:"right",color:r=>r.cv<0?RED:GREEN},{label:"SPI",key:"spi",w:.7,align:"right",bold:true,color:r=>parseFloat(r.spi)<1?RED:GREEN},{label:"CPI",key:"cpi",w:.7,align:"right",bold:true,color:r=>parseFloat(r.cpi)<1?RED:GREEN}],
          DATA.curvaS.map(x=>({mes:x.mes,pv:compact(x.pv),ev:compact(x.ev),ac:compact(x.ac),sv:x.ev-x.pv,cv:x.ev-x.ac,spi:x.pv?(x.ev/x.pv).toFixed(3):"—",cpi:x.ac?(x.ev/x.ac).toFixed(3):"—"})),{empty:"Sin datos mensuales."});}],
      ["Presupuesto y Costos",()=>{
        vDonut({title:"Distribución del Presupuesto",subtitle:"Ejecutado · comprometido · saldo libre",height:land?66:76,centerValue:(bt0.tot?(bt0.eje/bt0.tot*100).toFixed(1):"0.0")+"%",centerLabel:"EJECUTADO",
          items:[{label:"Ejecutado",value:bt0.eje,color:GREEN},{label:"Comprometido pendiente",value:Math.max(0,bt0.com-bt0.eje),color:AMBER},{label:"Saldo libre",value:Math.max(0,bt0.tot-bt0.eje),color:[157,178,204]}]});
        tiles([{label:"Presupuesto",value:compact(bt0.tot),sub:DATA.ficha.moneda,color:BLUE},{label:"Comprometido",value:compact(bt0.com),sub:(bt0.tot?(bt0.com/bt0.tot*100).toFixed(1):0)+"%",color:GREEN},{label:"Ejecutado",value:compact(bt0.eje),sub:(bt0.tot?(bt0.eje/bt0.tot*100).toFixed(1):0)+"%",color:AMBER},{label:"Saldo",value:compact(bt0.tot-bt0.eje),sub:"Disponible",color:TEAL}],4);
        vBars({title:"Ejecución por partida",subtitle:"Porcentaje ejecutado sobre presupuesto",labels:DATA.partidas.map(p=>p.codigo),height:land?58:66,series:[{name:"% ejecutado",color:TEAL,data:DATA.partidas.map(p=>p.presupuesto?+(p.ejecutado/p.presupuesto*100).toFixed(1):0)}]});
        sub2("Partidas presupuestales");
        const rows=DATA.partidas.map(p=>({codigo:p.codigo,nombre:p.nombre,pre:money(p.presupuesto),com:money(p.comprometido),eje:money(p.ejecutado),sal:p.presupuesto-p.ejecutado,pct:(p.presupuesto?(p.ejecutado/p.presupuesto*100).toFixed(1):"0")+"%"}));
        rows.push({codigo:"TOTAL",nombre:"",pre:money(bt0.tot),com:money(bt0.com),eje:money(bt0.eje),sal:bt0.tot-bt0.eje,pct:(bt0.tot?(bt0.eje/bt0.tot*100).toFixed(1):"0")+"%"});
        table([{label:"Cód.",key:"codigo",w:.6,bold:true},{label:"Partida",key:"nombre",w:2.4},{label:"Presupuesto",key:"pre",w:1.2,align:"right"},{label:"Comprometido",key:"com",w:1.2,align:"right"},{label:"Ejecutado",key:"eje",w:1.2,align:"right"},{label:"Saldo",key:"sal",w:1.1,align:"right",bold:true,color:r=>r.sal<0?RED:GREEN},{label:"% Ejec.",key:"pct",w:.8,align:"right",bold:true}],rows,{empty:"Sin partidas.",accent:r=>r.codigo==="TOTAL"?BLUE:null});}],
      ["Hitos Contractuales",()=>{const done=DATA.hitos.filter(h=>h.avance>=100).length;
        tiles([{label:"Total hitos",value:DATA.hitos.length,sub:"Contractuales",color:BLUE},{label:"Cumplidos",value:done,sub:(DATA.hitos.length?(done/DATA.hitos.length*100).toFixed(0):0)+"%",color:GREEN},{label:"Pendientes",value:DATA.hitos.length-done,sub:"En curso o por iniciar",color:AMBER},{label:"Vencidos",value:DATA.hitos.filter(h=>h.avance<100&&dBetween(today(),h.fechaPlan)<0).length,sub:"Requieren acción",color:RED}],4);
        if(DATA.hitos.length)vBars({title:"Avance de hitos",subtitle:"Porcentaje completado por hito",labels:DATA.hitos.map((h,i)=>"H"+(i+1)),height:land?56:64,series:[{name:"% avance",color:BLUE,data:DATA.hitos.map(h=>h.avance)}]});
        sub2("Registro de hitos");
        table([{label:"#",key:"n",w:.35,bold:true},{label:"Hito",key:"nombre",w:2.4,bold:true},{label:"Fecha plan.",key:"fp",w:1},{label:"Fecha real",key:"fr",w:1},{label:"Avance",key:"av",w:.7,align:"right",bold:true},{label:"Estado",key:"st",w:1.1,bold:true,color:r=>r.cl==="b-bad"?RED:r.cl==="b-warn"?AMBER:GREEN},{label:"Observaciones",key:"obs",w:2.2}],
          DATA.hitos.map((h,i)=>{const s=hitoState(h);return{n:i+1,nombre:h.nombre,fp:fmtD(h.fechaPlan),fr:fmtD(h.fechaReal),av:h.avance+"%",st:s.st,cl:s.cl,obs:h.obs||"—"};}),{empty:"Sin hitos.",accent:r=>r.cl==="b-bad"?RED:r.cl==="b-warn"?AMBER:GREEN});}],
      ["Cronograma de Actividades",()=>{const acts=DATA.actividades;
        if(!acts.length){para("Sin actividades registradas.",9,MUT,"italic");return;}
        const ts=[];acts.forEach(a=>ts.push(pDate(a.inicio).getTime(),pDate(a.fin).getTime()));
        const min=new Date(Math.min.apply(null,ts)),max=new Date(Math.max.apply(null,ts));let span=(max-min)/864e5;if(!(span>0))span=1;
        sub2("Diagrama de barras");const LW=Math.min(58,CW*.3),TW=CW-LW,RH=8.5;
        const axis=()=>{need(12);F("bold",6.4,MUT);
          for(let i=0;i<=5;i++){const d=new Date(min);d.setDate(d.getDate()+Math.round(span*i/5));
            doc.text(d.toLocaleDateString(DATA.config.fecha||"es-ES",{day:"2-digit",month:"short"}),M+LW+TW*i/5,y,{align:i===0?"left":i===5?"right":"center"});}
          y+=4;DC(LINE);doc.setLineWidth(.3);doc.line(M+LW,y,M+CW,y);y+=2.5;};
        axis();
        acts.forEach((a,i)=>{need(RH,axis);if(i%2===0){FC(ZEB);doc.rect(M,y-1,CW,RH,"F");}
          F("normal",7.2,INK);doc.text(doc.splitTextToSize(a.nombre,LW-4)[0]||a.nombre,M+1,y+4.2);
          FC([234,240,248]);doc.roundedRect(M+LW,y+.6,TW,RH-3,1.4,1.4,"F");
          let l=((pDate(a.inicio)-min)/864e5)/span,w=((pDate(a.fin)-pDate(a.inicio))/864e5)/span;
          if(!isFinite(l))l=0;if(!isFinite(w))w=0;l=Math.max(0,Math.min(1,l));w=Math.max(.012,Math.min(1-l,w));
          FC(a.estado==="done"?GREEN:a.estado==="progress"?BLUE:AMBER);
          doc.roundedRect(M+LW+l*TW,y+.6,Math.max(2.4,w*TW),RH-3,1.4,1.4,"F");
          if(w*TW>11){F("bold",6,[255,255,255]);doc.text(a.avance+"%",M+LW+l*TW+Math.max(2.4,w*TW)/2,y+4.4,{align:"center"});}
          y+=RH;});
        gap(5);sub2("Listado detallado");
        table([{label:"Actividad",key:"nombre",w:2.3,bold:true},{label:"Responsable",key:"resp",w:1.5},{label:"Inicio",key:"ini",w:1},{label:"Fin",key:"fin",w:1},{label:"Días",key:"dur",w:.6,align:"right"},{label:"Avance",key:"av",w:.7,align:"right",bold:true},{label:"Estado",key:"st",w:1,bold:true,color:r=>r.estado==="done"?GREEN:r.estado==="progress"?BLUE:AMBER}],
          acts.map(a=>({nombre:a.nombre,resp:a.responsable||"—",ini:fmtD(a.inicio),fin:fmtD(a.fin),dur:dBetween(a.inicio,a.fin),av:a.avance+"%",estado:a.estado,st:a.estado==="done"?"Completada":a.estado==="progress"?"En curso":"Pendiente"})),{accent:r=>r.estado==="done"?GREEN:r.estado==="progress"?BLUE:AMBER});}],
      ["EDT · Ruta Crítica (CPM)",()=>{const c=computeCPM(),rows=hierSort(c.rows);
        tiles([{label:"Fases",value:DATA.edt.filter(a=>!a.duracion).length,sub:"Agrupadores",color:GREEN},{label:"Actividades",value:DATA.edt.filter(a=>a.duracion>0).length,sub:"Con duración",color:BLUE},{label:"Ruta crítica",value:c.critical.length,sub:"Holgura cero",color:RED},{label:"Duración total",value:c.duration+" d",sub:(c.start?fmtD(fDate(c.start)):"—")+" → "+(c.end?fmtD(fDate(c.end)):"—"),color:TEAL}],4);
        vGantt(rows);sub2("Estructura de desglose y cálculo CPM");
        table([{label:"Niv.",key:"niv",w:.45,bold:true},{label:"Código",key:"cod",w:.7,bold:true},{label:"Actividad",key:"nom",w:2.5,bold:true},{label:"Responsables",key:"resp",w:1.5},{label:"Dur.",key:"dur",w:.6,align:"right"},{label:"Dep.",key:"dep",w:.8},{label:"Inicio",key:"ini",w:.95},{label:"Fin",key:"fin",w:.95},{label:"Holg.",key:"hol",w:.6,align:"right",bold:true,color:r=>r.crit?RED:INK},{label:"Ruta",key:"ruta",w:.85,bold:true,color:r=>r.crit?RED:MUT}],
          rows.map(a=>({niv:"L"+a.nivel,cod:a.codigo||"—",nom:"   ".repeat(a.nivel)+a.nombre,resp:(a.responsables||[]).join(", ")||"—",dur:(a.durCalc!=null?a.durCalc:a.duracion)+" d",dep:(a.dependencias||[]).map(d=>"#"+d).join(" ")||"—",ini:a.fechaInicio?fmtD(a.fechaInicio):"—",fin:a.fechaFin?fmtD(a.fechaFin):"—",hol:a.fase?"—":a.holgura+" d",ruta:a.isCritical?"CRÍTICA":"Normal",crit:a.isCritical})),{empty:"Sin actividades EDT.",accent:r=>r.crit?RED:null});}],
      ["Gestión de Riesgos",()=>{const all=sortedRisks(),act=all.filter(r=>r.activo!==false),cnt=k=>act.filter(r=>riskLevel(r).cls===k).length;
        tiles([{label:"Críticos",value:cnt("c"),sub:"Score 15–25",color:RED},{label:"Altos",value:cnt("h"),sub:"Score 9–14",color:AMBER},{label:"Medios",value:cnt("m"),sub:"Score 6–8",color:[200,160,0]},{label:"Bajos",value:cnt("l"),sub:"Score 1–5",color:GREEN}],4);
        para("Exposición (activos): "+act.reduce((s,r)=>s+r.prob*r.imp,0)+" pts  ·  Registrados: "+all.length+"  ·  Inactivos: "+(all.length-act.length)+"  ·  Próximo ID: R-"+pad(riskSeq()),8.6,MUT);
        sub2("Matriz probabilidad × impacto");
        const lw=11,cwid=(CW-lw)/5,chh=Math.min(cwid*.62,20);need(chh*5+14);
        F("bold",6.6,MUT);for(let i=1;i<=5;i++)doc.text("I"+i,M+lw+cwid*(i-.5),y,{align:"center"});y+=4;
        const fills={1:[224,247,236],2:[240,250,214],3:[253,240,213],4:[252,228,196],5:[253,224,228]},stk={1:GREEN,2:LIME,3:AMBER,4:[190,110,0],5:RED};
        for(let p=5;p>=1;p--){F("bold",6.6,MUT);doc.text("P"+p,M+lw-3,y+chh/2+1,{align:"right"});
          for(let i=1;i<=5;i++){const s=p*i,lv=s>=15?5:s>=9?4:s>=6?3:s>=4?2:1,x=M+lw+cwid*(i-1);
            FC(fills[lv]);DC(stk[lv]);doc.setLineWidth(.3);doc.roundedRect(x+.6,y+.6,cwid-1.2,chh-1.2,1.6,1.6,"FD");
            F("bold",5.4,[150,165,185]);doc.text(String(s),x+cwid-2.6,y+3.6,{align:"right"});
            const ids=all.filter(r=>r.prob===p&&r.imp===i),pr=Math.max(1,Math.floor((cwid-4)/7.4));
            ids.slice(0,pr*2).forEach((r,k)=>{const rx=x+2.2+(k%pr)*7.4,ry=y+5+Math.floor(k/pr)*7;
              if(r.activo===false){DC([150,165,185]);doc.setLineWidth(.35);doc.roundedRect(rx,ry,6.4,5.6,1.2,1.2,"S");F("bold",5.6,[120,138,160]);}
              else{FC(NAVY);doc.roundedRect(rx,ry,6.4,5.6,1.2,1.2,"F");F("bold",5.6,[255,255,255]);}
              doc.text(String(r.id),rx+3.2,ry+3.9,{align:"center"});});
            if(ids.length>pr*2){F("bold",5.2,MUT);doc.text("+"+(ids.length-pr*2),x+cwid-3,y+chh-2.4,{align:"right"});}}
          y+=chh;}
        y+=5;F("italic",7,MUT);need(6);doc.text("Chip sólido = activo · contorneado = inactivo · número = ID de la serie acumulativa",M,y);y+=7;
        sub2("Registro detallado");
        table([{label:"ID",key:"id",w:.62,bold:true,color:r=>r.cls==="c"?RED:r.cls==="h"?AMBER:INK},{label:"Riesgo",key:"riesgo",w:2.2,bold:true},{label:"Categoría",key:"cat",w:1},{label:"P",key:"p",w:.35,align:"right"},{label:"I",key:"i",w:.35,align:"right"},{label:"Score",key:"s",w:.55,align:"right",bold:true},{label:"Nivel",key:"niv",w:.75,bold:true,color:r=>r.cls==="c"?RED:r.cls==="h"?AMBER:r.cls==="m"?[190,150,0]:GREEN},{label:"Estrategia",key:"est",w:.9},{label:"Responsable",key:"resp",w:1.1},{label:"Causa raíz / Plan",key:"cp",w:2.6},{label:"Estado",key:"st",w:.7,bold:true,color:r=>r.on?GREEN:MUT}],
          all.map(r=>{const L=riskLevel(r);return{id:"R-"+pad(r.id),riesgo:r.riesgo,cat:r.categoria,p:r.prob,i:r.imp,s:L.s,niv:L.txt,cls:L.cls,est:r.estrategia,resp:r.responsable||"—",cp:"Causa: "+(r.causaRaiz||"—")+"  ·  Plan: "+(r.planMejora||"—"),on:r.activo!==false,st:r.activo===false?"Inactivo":"Activo"};}),{empty:"Sin riesgos.",accent:r=>r.cls==="c"?RED:r.cls==="h"?AMBER:null});}],
      ["Tablero Kanban EDT",()=>{const c=computeCPM(),list=hierSort(c.rows).filter(a=>!a.fase&&(a.durCalc||a.duracion||0)>0),n=k=>list.filter(a=>(a.kb||"todo")===k).length,pct=list.length?Math.round(n("done")/list.length*100):0;
        tiles([{label:"Por hacer",value:n("todo"),sub:"Backlog",color:MUT},{label:"En progreso",value:n("inprogress"),sub:"Ejecución",color:BLUE},{label:"En revisión",value:n("review"),sub:"Control",color:AMBER},{label:"Completadas",value:n("done"),sub:pct+"% del tablero",color:GREEN}],4);
        need(12);FC([234,240,248]);doc.roundedRect(M,y,CW,5,2.5,2.5,"F");FC(GREEN);doc.roundedRect(M,y,Math.max(2,CW*pct/100),5,2.5,2.5,"F");
        if(pct>12){F("bold",7,[255,255,255]);doc.text(pct+"% completado",M+CW*pct/200,y+3.5,{align:"center"});}y+=10;
        sub2("Tarjetas por columna");
        table([{label:"Columna",key:"col",w:1,bold:true,color:r=>r.k==="done"?GREEN:r.k==="inprogress"?BLUE:r.k==="review"?AMBER:MUT},{label:"Código",key:"cod",w:.7,bold:true},{label:"Actividad",key:"nom",w:2.4,bold:true},{label:"Etiquetas",key:"tags",w:1.4},{label:"Responsables",key:"resp",w:1.5},{label:"Dur.",key:"dur",w:.6,align:"right"},{label:"Holg.",key:"hol",w:.6,align:"right"},{label:"Crítica",key:"crit",w:.7,bold:true,color:r=>r.crit?RED:MUT}],
          list.slice().sort((a,b)=>KB_STATES.indexOf(a.kb||"todo")-KB_STATES.indexOf(b.kb||"todo")).map(a=>({k:a.kb||"todo",col:KB_NAMES[a.kb||"todo"],cod:a.codigo||"—",nom:a.nombre,tags:(a.tags||[]).join(", ")||"—",resp:(a.responsables||[]).join(", ")||"—",dur:(a.durCalc||a.duracion)+" d",hol:a.holgura+" d",crit:a.isCritical?"SÍ":"No"})),{empty:"Sin actividades.",accent:r=>r.crit?RED:null});}],
      ["Control de Cambios",()=>{const tc=DATA.cambios.reduce((s,x)=>s+(+x.impactoCosto||0),0),td=DATA.cambios.reduce((s,x)=>s+(+x.impactoTiempo||0),0);
        tiles([{label:"Órdenes",value:DATA.cambios.length,sub:"Registradas",color:BLUE},{label:"Aprobadas",value:DATA.cambios.filter(x=>x.estado==="Aprobada").length,sub:"En firme",color:GREEN},{label:"Impacto costo",value:compact(tc),sub:DATA.ficha.moneda,color:RED},{label:"Impacto plazo",value:td+" d",sub:"Acumulado",color:AMBER}],4);
        sub2("Registro de órdenes de cambio");
        table([{label:"N° OC",key:"id",w:.8,bold:true},{label:"Descripción",key:"d",w:3},{label:"Tipo",key:"t",w:.9},{label:"Impacto costo",key:"c",w:1.2,align:"right",bold:true,color:r=>r.cn>0?RED:GREEN},{label:"Días",key:"m",w:.6,align:"right"},{label:"Estado",key:"s",w:1,bold:true,color:r=>r.s==="Aprobada"?GREEN:r.s==="Rechazada"?RED:AMBER},{label:"Fecha",key:"f",w:1}],
          DATA.cambios.map(x=>({id:x.id,d:x.descripcion,t:x.tipo,c:money(x.impactoCosto),cn:x.impactoCosto,m:x.impactoTiempo,s:x.estado,f:fmtD(x.fecha)})),{empty:"Sin órdenes de cambio.",accent:r=>r.s==="Aprobada"?GREEN:r.s==="Rechazada"?RED:AMBER});}],
      ["Entregables y Documentos",()=>{const ap=DATA.entregables.filter(e=>e.estado==="Aprobado").length;
        tiles([{label:"Entregables",value:DATA.entregables.length,sub:"Totales",color:BLUE},{label:"Aprobados",value:ap,sub:(DATA.entregables.length?(ap/DATA.entregables.length*100).toFixed(0):0)+"%",color:GREEN},{label:"En curso",value:DATA.entregables.filter(e=>e.estado==="En curso").length,sub:"Ejecución",color:AMBER},{label:"Pendientes",value:DATA.entregables.filter(e=>e.estado==="Pendiente").length,sub:"Por iniciar",color:MUT}],4);
        sub2("Listado de entregables");
        table([{label:"Código",key:"c",w:.8,bold:true},{label:"Entregable",key:"n",w:2.6,bold:true},{label:"Tipo",key:"t",w:.9},{label:"Responsable",key:"r",w:1.6},{label:"Fecha",key:"f",w:1},{label:"Estado",key:"s",w:1,bold:true,color:r=>r.s==="Aprobado"?GREEN:r.s==="Rechazada"?RED:r.s==="En curso"?AMBER:MUT},{label:"Avance",key:"a",w:.7,align:"right",bold:true}],
          DATA.entregables.map(e=>({c:e.codigo,n:e.nombre,t:e.tipo,r:e.responsable||"—",f:fmtD(e.fecha),s:e.estado,a:e.avance+"%"})),{empty:"Sin entregables.",accent:r=>r.s==="Aprobado"?GREEN:r.s==="Rechazada"?RED:r.s==="En curso"?AMBER:null});}],
      ["Calendario y Festivos",()=>{const c=computeCPM();
        tiles([{label:"Modo de cálculo",value:DATA.config.weekend?"Calendario":"Hábiles",sub:DATA.config.weekend?"Incluye fines de semana":"Excluye fines de semana",color:BLUE},{label:"Festivos",value:DATA.config.festivos.length,sub:"Recurrentes cada año",color:AMBER},{label:"Duración EDT",value:c.duration+" d",sub:"Resultado del CPM",color:TEAL},{label:"Moneda",value:DATA.config.moneda,sub:DATA.config.fecha==="en-US"?"MM/DD/AAAA":"DD/MM/AAAA",color:GREEN}],4);
        para(DATA.config.weekend?"El cálculo considera todos los días del calendario, incluidos sábados, domingos y festivos.":"El cálculo considera únicamente días hábiles (lunes a viernes), excluyendo los festivos listados.",8.8,MUT);
        sub2("Días festivos configurados");
        table([{label:"Fecha",key:"f",w:.8,bold:true},{label:"Mes",key:"m",w:1.1},{label:"Festivo",key:"n",w:3}],
          DATA.config.festivos.slice().sort((a,b)=>a.mes-b.mes||a.dia-b.dia).map(x=>({f:String(x.dia).padStart(2,"0")+"/"+String(x.mes).padStart(2,"0"),m:MONTHS[x.mes-1],n:x.nombre})),{empty:"Sin festivos configurados."});}]
    ];
    for(let i=0;i<steps.length;i++){const nm=steps[i][0],fn=steps[i][1];
      msg.textContent="Sección "+(i+1)+" de "+steps.length;sub.textContent=nm;
      bar.style.width=Math.round(14+(i+1)/steps.length*80)+"%";await yieldUI();
      try{page(nm);fn();ok++;}catch(err){fail++;fails.push(nm);console.warn("PDF "+nm,err);
        try{F("italic",8.5,RED);need(8);doc.text("Sección no disponible: "+String(err.message||err).slice(0,110),M,y);y+=8;}catch(e){}}}
    msg.textContent="Página de cierre";bar.style.width="96%";
    doc.addPage();FC(NAVY);doc.rect(0,0,PW,PH,"F");FC([19,39,67]);doc.rect(0,PH*.62,PW,PH*.38,"F");FC(CYAN);doc.rect(0,PH*.34,PW,1.4,"F");
    F("bold",22,[255,255,255]);doc.text("Fin del Informe",PW/2,PH*.30,{align:"center"});
    F("normal",11,[160,190,220]);doc.text(String(DATA.ficha.nombre),PW/2,PH*.42,{align:"center"});
    doc.text(new Date().toLocaleString(DATA.config.fecha||"es-ES"),PW/2,PH*.48,{align:"center"});
    doc.text("Secciones incluidas: "+ok+" de "+(steps.length+1),PW/2,PH*.54,{align:"center"});
    if(fail){F("normal",9,[255,150,170]);doc.text("Con advertencia: "+fails.join(", ").slice(0,120),PW/2,PH*.60,{align:"center"});}
    F("bold",14,[0,212,255]);doc.text("CAQJ",PW/2,PH*.74,{align:"center"});
    F("normal",8,[130,160,190]);doc.text("Flow Plan V1.0.1 · Gestión Integral de Proyectos",PW/2,PH*.80,{align:"center"});
    const total=doc.getNumberOfPages();
    for(let i=2;i<total;i++){doc.setPage(i);DC(LINE);doc.setLineWidth(.3);doc.line(M,PH-10,PW-M,PH-10);
      F("normal",7,MUT);doc.text("Flow Plan · CAQJ",M,PH-6);doc.text(DATA.ficha.codigo,PW/2,PH-6,{align:"center"});
      F("bold",7,INK);doc.text("Página "+i+" de "+total,PW-M,PH-6,{align:"right"});}
    msg.textContent="Descargando…";sub.textContent=total+" páginas";bar.style.width="100%";await yieldUI();
    doc.save("Informe_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+(land?"_horizontal":"_vertical")+".pdf");
    addLog("Informe PDF generado ("+total+" páginas, "+ok+" secciones)");saveData(true);
    toast(fail?("PDF generado · "+fail+" sección(es) con advertencia"):("PDF generado · "+total+" páginas con gráficas"),fail?"bad":"ok");
  }catch(err){console.error(err);
    if(doc){try{doc.save("Informe_"+String(DATA.ficha.codigo||"proyecto")+"_"+today()+"_parcial.pdf");toast("PDF parcial descargado","bad");}catch(e){toast("No se pudo generar el PDF: "+String(err.message||err).slice(0,80),"bad");}}
    else toast("No se pudo generar el PDF: "+String(err.message||err).slice(0,80),"bad");
  }finally{scrim.classList.remove("on");bar.style.width="0%";renderAll();refreshEdt();}
}

/* ═════ RENDER GLOBAL / INIT ═════ */
function renderAll(){[["Dashboard",renderDashboard],["Ficha",renderFicha],["Hitos",renderHitos],["CurvaS",renderCurvaFull],["Costos",renderCostos],["Cronograma",renderCronograma],["Kanban",renderKanban],["Cambios",renderCambios],["Riesgos",renderRiesgos],["EDT",renderEdt],["Entregables",renderEntregables],["Log",renderLog],["Config",renderConfig],["Chip",updateChip],["Festivos",updateFestCount],["Badges",updateBadges],["Notas",renderNotas]].forEach(p=>{try{p[1]();}catch(e){console.error("render "+p[0]+":",e);}});applyUILanguage();}
let rzT=null;
window.addEventListener("resize",()=>{clearTimeout(rzT);rzT=setTimeout(()=>{
if(document.getElementById("v-edt").classList.contains("on"))drawGantt();
if(document.getElementById("netModal").classList.contains("on"))drawNetwork();},220);});
(function init(){try{if(DATA.config.sidebar)document.getElementById("sidebar").classList.add("collapsed");}catch(e){}
applyTheme();riskSeq();renderAll();checkNotaReminders();setInterval(checkNotaReminders,20000);requestAnimationFrame(()=>requestAnimationFrame(()=>drawGantt()));
console.log("%c✅ Flow Plan V1.0.1 listo","color:#00d4ff;font-weight:bold;font-size:13px");
console.log("%cRed EDT → SVG completo · Proyecto → Markdown para Joplin (Configuración)","color:#00e08a;font-weight:bold");})();
