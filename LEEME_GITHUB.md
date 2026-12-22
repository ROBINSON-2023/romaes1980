# Ficha de Trayectoria Educativa — versión 8 instalable (PWA)

Incluye Inicial, Primaria, Secundaria y CEBA. Conserva la portada, la ficha de ocho secciones, la importación, las sugerencias de redacción y la exportación.

## 1. Incorporar al sitio de GitHub Pages existente (sin reemplazar la página principal)

1. Descomprime el ZIP. Contiene una sola carpeta: `trayectoria`.
2. Copia esa carpeta completa en el directorio que GitHub Pages ya publica (junto a tu `index.html` principal). Si publicas desde `docs/`, ubícala en `docs/trayectoria/` en vez de la raíz.
3. Conserva el `index.html` principal y los demás archivos de tu web. **No descomprimas los archivos internos del aplicativo directamente sobre el sitio raíz**.
4. En el menú o botón de Trayectoria de tu página principal, agrega o actualiza su enlace:

   ```html
   <a href="./trayectoria/">Trayectoria educativa</a>
   ```

   Si ya tienes un botón o enlace diseñado, solo cambia su atributo `href` a `./trayectoria/`. El enlace anterior está pensado para la página principal; si lo agregas en otra subcarpeta, ajusta la ruta relativa.
5. No necesitas cambiar la configuración de publicación que ya funciona. Confirma los archivos y espera la actualización de Pages. Abre tu dirección existente seguida de `trayectoria/` (ejemplo: `https://TU-USUARIO.github.io/TU-REPOSITORIO/trayectoria/`).
6. La portada incluye «Volver a la página principal» y los controles para instalar la aplicación. El modo sin conexión se limita a la carpeta `trayectoria/`, no al resto de tu sitio. Requiere una primera visita online por HTTPS.
7. Comprueba que el menú abra el aplicativo y que el sitio principal siga accesible. No publiques registros JSON ni datos de estudiantes.
8. Si usaste antes la ficha en otra URL, exporta un respaldo JSON y restáuralo aquí. La app separa sus registros por ubicación.

Estructura esperada en el directorio publicado:

```
index.html                 ← Tu web principal existente: conservar
[otros archivos del sitio]
trayectoria/
  index.html               ← Aplicativo de trayectoria
  sw.js
  manifest.webmanifest
  icons/
  vendor/
  LEEME_GITHUB.md
```

## 2. Instalar y trabajar desde cualquier equipo
- **PC o laptop:** abre el enlace en Chrome o Edge y pulsa «Instalar aplicativo», o usa el menú de instalación del navegador.
- **Android (celular/tablet):** abre el enlace en Chrome y pulsa «Instalar aplicativo» o «Añadir a pantalla de inicio».
- **iPhone/iPad:** abre el enlace en Safari → Compartir → Añadir a pantalla de inicio.
- **Otros navegadores:** puedes trabajar directamente en la página aunque no ofrezcan instalación.
- El modo sin conexión necesita una primera visita por HTTPS y que se termine la descarga de los archivos. Si el navegador elimina el caché, conecta a internet nuevamente. La importación incluye lectores locales de Excel y PDF. El acta oficial de Inicial EBR de 2 páginas ya tiene lectura por posición de columna; CEBA continúa con Excel, CSV o datos pegados hasta disponer de una plantilla PDF específica.

## 3. Guardado y respaldo
- Cada cambio se guarda de inmediato en el almacenamiento local del navegador. Se intenta también conservar una copia en IndexedDB. El botón «Guardar ahora» confirma el estado y solicita almacenamiento persistente cuando está disponible.
- Revisa el indicador «Guardado». Si indica que no se guardó, descarga un respaldo antes de cerrar.
- Desde la portada o barra superior pulsa «Respaldar datos» o «Respaldo JSON». Se descarga un archivo con los niveles y aulas guardados. Conserva una copia en un lugar privado y seguro.
- Para continuar en otro equipo, exporta JSON en el dispositivo original, transfiérelo por un medio privado y elige «Restaurar respaldo» en el nuevo. La restauración reemplaza los datos locales existentes: respáldalos primero.
- Si utilizabas la versión anterior, exporta su respaldo JSON antes de cambiar y restáuralo en la versión publicada. El almacenamiento de un archivo local y de GitHub Pages no es el mismo.
- GitHub Pages es alojamiento estático: **no es una base de datos**. No hay sincronización automática entre equipos ni usuarios. Un cambio en otro equipo no se verá hasta transferir y restaurar un respaldo. No edites simultáneamente en dos pestañas o dispositivos si pretendes consolidar sus cambios.
- No uses modo incógnito para registros permanentes. Limpiar los datos del sitio, cambiar de navegador, cambiar de URL o perder el dispositivo puede eliminar el acceso a registros locales. El respaldo frecuente sigue siendo indispensable.

## 4. Privacidad y mantenimiento
- Esta edición pública comienza sin estudiantes precargados ni datos de la institución anterior.
- No publiques el padrón, los respaldos, actas, fichas ni datos personales en GitHub. El código y las imágenes de la aplicación pueden ser públicos; los datos se tratan en el dispositivo y no se transmiten a un servidor por el aplicativo.
- Protege el acceso al equipo, usa un perfil privado y protege los archivos descargados. El almacenamiento local no está cifrado por el aplicativo y no tiene cuentas de usuario ni control institucional de acceso.
- Si necesitas sincronización real y uso compartido, será necesaria una base de datos con autenticación, permisos y medidas de protección de datos, además de GitHub Pages.
- Al actualizar archivos del aplicativo, cambia la versión de caché en `sw.js` (por ejemplo de v4 a v5). Haz primero respaldos. Cierra las pestañas anteriores y vuelve a abrir el enlace para activar la nueva versión.
- Dependencias incluidas: SheetJS 0.20.3, PDF.js 3.11.174 (evaluación dinámica deshabilitada), jsPDF 2.5.1 y AutoTable 3.8.2; licencias en `vendor/`. Revisa periódicamente las versiones y avisos de seguridad.

## Referencias
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing
- https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria

## Actualización de diseño (v2)
Las ocho secciones tienen fondos diferenciados, bloques de campos y tablas mejor presentados, y valores ingresados o importados en negrita. Se mantiene el almacenamiento del navegador. Si ya instalaste la versión anterior, actualiza los archivos del mismo repositorio, cierra todas las pestañas/ventanas de la app y vuelve a abrirla con internet. Conserva un respaldo JSON antes de actualizar.

## Correcciones de formularios y Registro IV bimestre (v4)
- VII. Barreras y apoyos educativos: dos campos según la imagen del Anexo 3 facilitada por el usuario. Los registros de barreras previos se leen como texto consolidado; ambos campos se incluyen en Word/PDF.
- VI. Conducta: una nota válida de 0 a 20 genera una descripción editable según los rangos ya previstos en el aplicativo (18–20 AD, 14–17 A, 11–13 B y 0–10 C). Estas son equivalencias de trabajo del aplicativo, no una nueva disposición normativa.
- IV. Registro B4: importa solo áreas reconocidas y con calificación AD/A/B/C o conclusión propia. El nivel representativo de varias competencias se mantiene como moda (regla previa del aplicativo). El comentario general, cuando está identificado, alimenta la recomendación. Al confirmar una importación B4, reemplaza las áreas y notas anteriores para cada estudiante vinculado, incluso si un área antes existía y ahora no está evaluada. Realiza respaldo JSON antes de reimportar. El resto de la ficha permanece. Las actas posteriores no sobrescriben B4. Si un PDF pierde columnas vacías, no se asignan sus notas posicionales. Revisa la vista previa; códigos/nombres en conflicto no se enlazan.
- Inicial y Primaria: se excluye Inglés del listado y de la generación de fortalezas para la configuración solicitada. En otros niveles puede registrarse si está realmente evaluado.
- Se probaron importaciones de ejemplos sintéticos; una plantilla real distinta puede necesitar ajuste. Las hojas u encabezados no identificables no se enlazan: revisar antes de confirmar.

## Auto-redacción diferenciada (v5)
- En VII se mantienen exactamente los dos campos del Anexo 3. Cada uno incluye su botón «Auto-redactar con IA». Al redactar una barrera sin texto, se abre el banco de observaciones: selecciona solo las que efectivamente observaste. Si ya escribiste una descripción, el botón la reformula.
- El apoyo se propone en función de la barrera registrada o se reformula a partir del apoyo escrito por el docente. La opción sin barreras produce textos variados de seguimiento inclusivo. Revisa y adapta siempre cada propuesta.
- Se combina un banco de frases y reglas de redacción locales, con contexto de Inicial, Primaria, Secundaria o CEBA, y se priorizan textos distintos de los registrados en las fichas del mismo navegador. Pulsar otra vez genera una alternativa. Se amplió también el motor de variantes para fortalezas, dificultades, lectura, convivencia, conducta y recomendaciones. El sistema no es un servicio de IA generativa externo; no necesita conexión ni una clave API. El banco es finito y no puede comprobar la unicidad entre distintos docentes y dispositivos. No se infieren barreras a partir de notas o de características personales.
- Guarda un respaldo JSON antes de actualizar; sustituye solamente los archivos de la carpeta trayectoria, no el index.html de tu página principal. Cierra todas las pestañas y vuelve a abrir con internet para activar el caché v5. Después puede funcionar sin conexión.


## Seguimiento de fichas y asistencia (v6)
- En V. Asistencia y puntualidad, cada indicador (asistencia regular, puntualidad y justificación) tiene su propio botón «Auto-redactar». La propuesta depende de la alternativa seleccionada y contrasta tardanzas/faltas registradas; no modifica las otras dos respuestas. Si no se seleccionó una alternativa, el botón solicita hacerlo primero. Revisa la coherencia cuando los conteos numéricos contradicen la alternativa marcada.
- El resumen «Fichas verificadas · aula actual» cuenta como completas únicamente las fichas que alcanzan el 100 % de las ocho secciones y cumplen sus validaciones; en Asistencia y puntualidad exige alternativa y descripción en cada uno de los tres ítems. También distingue estudiantes en proceso y pendientes. El modo Monitor muestra el mismo conteo y el selector identifica cada ficha con ✓ completa, ◐ en proceso o ○ pendiente. Es un control de llenado, no una certificación oficial del contenido.
- El motor crea múltiples variantes de redacción a partir de las observaciones y valores ingresados, priorizando no repetir textos de otros estudiantes del mismo navegador. La biblioteca es finita y la unicidad no se comparte entre diferentes dispositivos.
- Para aplicar esta versión, conserva el index.html principal del sitio, reemplaza solamente los archivos dentro de `trayectoria/` y permite que Pages publique. La caché de la PWA cambió a v6; abre la app una vez con internet para descargar la versión nueva. Respalda los datos JSON antes de actualizar.


## Corrección de acta oficial de Inicial EBR (v7)
- Se reconoce el acta SIAGIE de Inicial EBR de 2 páginas y se detectan edad, sección, turno, I.E., código modular y UGEL.
- Las 14 columnas de competencias se leen por su posición horizontal; una celda vacía no desplaza las notas de las competencias siguientes.
- Se conservan los niveles exactos de cada competencia dentro de la descripción de su área. El campo de calificativo anual del área queda sin asignar porque el propio acta indica que es una conclusión del análisis global y no un promedio/moda de competencias. El docente debe revisarlo y consignarlo según la evaluación global.
- Castellano como segunda lengua y competencias transversales solo se incorporan cuando el acta contiene un calificativo; las transversales se consideran para 5 años según la nota del acta. Inglés no se importa en Inicial.
- El año y docente impresos en el acta se conservan como datos de la fuente y no reemplazan el año ni el docente de la ficha de trayectoria.
- Respalda los registros JSON antes de actualizar. Sustituye solo `trayectoria/`, conserva el `index.html` principal y vuelve a abrir con internet para activar la caché v7.


## 5. Correcciones de Inicial — versión 8

- La sección IV presenta las competencias del Programa Curricular de Educación Inicial (Ciclo II) agrupadas por área curricular.
- Para 5 años se muestran las dos competencias transversales que reporta el acta SIAGIE. La competencia de Castellano como segunda lengua se agrega solo si corresponde al contexto bilingüe; no se agrega Inglés.
- El Acta Inicial se interpreta por posición de sus 14 columnas de competencia. El tercer desempeño de Personal Social se mantiene dentro de esa área; no se separa como Educación Religiosa.
- El Registro de Notas del IV bimestre de Inicial se lee por hoja y por competencia: conserva cada nivel de logro y su conclusión descriptiva. No calcula promedios ni modas por área.
- El padrón enlaza DNI y Código del Estudiante; el Acta se relaciona por DNI y el Registro B4 por Código del Estudiante. Así se evita confundir códigos de distinto tipo.
- Las celdas sin nivel de logro ni conclusión permanecen vacías y no desplazan otras competencias.
- En cada competencia de Inicial hay un botón de auto-redacción. El botón general completa únicamente descripciones faltantes para no reemplazar las conclusiones originales del IV bimestre. Las sugerencias son locales, editables y deben validarse con las evidencias del docente.
- La auto-redacción de comunicación/lectura de Inicial usa expresiones apropiadas para la edad: escucha de relatos, lectura compartida, observación de imágenes, anticipación y expresión oral.

### Orden recomendado para importar el aula de Inicial

1. Selecciona **Inicial → 5 años**.
2. Importa el **Padrón Inicial** para registrar estudiantes, DNI, código SIAGIE y datos familiares.
3. Importa el **Acta Oficial de Evaluación Inicial EBR** para relacionar los calificativos por competencia y la situación final.
4. Importa el **Registro de Notas del IV bimestre** para incorporar los niveles de logro y conclusiones descriptivas por competencia. Este registro reemplaza las calificaciones previas de aprendizaje de ese estudiante, pero no borra sus datos personales ni familiares.
5. Revisa las competencias de cada estudiante antes de exportar Word o PDF.

**Privacidad:** no subas al repositorio público el padrón, las actas, el Excel de notas ni los respaldos JSON. Solo publica los archivos de la aplicación.
