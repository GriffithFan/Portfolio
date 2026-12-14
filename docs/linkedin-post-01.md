# Posteo 1 — El supuesto que venció cuando empezamos a producir más

> Primer posteo del perfil. Sale de la **decisión 2** del caso de estudio público
> (`github.com/GriffithFan/carrot-caso-de-estudio`).
>
> **Por qué esta y no otra.** De las nueve, es la única donde la consecuencia le cae a una
> persona y no al código: un técnico pierde el crédito de un trabajo que hizo. Eso se
> entiende sin ser programador, que es la mitad de tus contactos. Y termina en un error
> propio, no en un acierto: es lo que hace que un posteo técnico no suene a folleto.
>
> **Lo que lo hace bueno de verdad** es la causa: el modelo no se rompió por un caso raro,
> se rompió porque el equipo empezó a resolver más trabajo. Y el supuesto nunca estuvo en
> el contrato —siempre se pudo volver a un mismo predio—: estaba apoyado en los datos, que
> todavía no mostraban una repetición. Eso no lo cuenta casi nadie, porque obliga a admitir
> que el error propio salió a la luz gracias a que las cosas salieron bien.

---

## El vocabulario, para que el posteo sea exacto

| Término | Qué es |
|---|---|
| **CUE** | Identificador del establecimiento: jardín, primaria, secundaria. |
| **Predio** | Identificador del lugar físico. **Puede agrupar uno o varios CUE.** |
| **Incidencia** | El trabajo a realizar sobre ese predio —mantenimiento, reinstalación, reingeniería, mudanza— con los comentarios de los auditores y las notas. |
| **Cronograma** | La instancia con fecha y el nombre de quien la va a resolver. Vive **dentro** de la incidencia. |

La cadena, entonces, es: el cliente entrega **incidencias ligadas a un predio**, y dentro
de cada incidencia se agendan los **cronogramas**.

---

## Formato

- Los **primeros dos renglones** son lo único que se ve antes del «ver más».
- Renglón en blanco entre párrafos. LinkedIn no los agrega.
- El enlace **va en el cuerpo**, no en un comentario aparte.
- Tres etiquetas al final, no diez.

---

## Texto para pegar

```text
Un técnico perdió el crédito de un trabajo que sí había hecho.

Lo que destapó el error no fue un caso raro ni un pico de carga. Fue que empezamos a producir más.

Trabajamos sobre predios. El predio es el lugar físico, y puede agrupar uno o varios establecimientos: un jardín y una secundaria funcionando en el mismo terreno cuentan como un solo predio. El cliente nos entrega incidencias, y cada incidencia describe el trabajo a hacer ahí: un mantenimiento, una reingeniería, una mudanza. Adentro de la incidencia se agendan los cronogramas, con la fecha y el nombre de quien lo va a resolver.

Cuando modelé el sistema, el código del predio era la clave única. Un predio, un registro. Nada en el contrato decía que fuera así: siempre se pudo volver a un mismo predio. Pero en los datos que tenía no había un solo caso que lo contradijera, porque con el volumen de entonces un predio no nos volvía dos veces.

Después el equipo empezó a resolver bastante más, y el cliente empezó a devolvernos predios que ya habíamos atendido, meses más tarde y con una incidencia nueva. Casi siempre un mantenimiento. A veces una mudanza de establecimiento, un cierre por falta de alumnos, una reinstalación después de un accidente en el lugar.

Con el código del predio como clave única, la única salida era reusar el registro y pisar la incidencia vieja. Y pisarla borraba el rastro del trabajo anterior: al archivar un predio ya facturado se perdía el técnico que lo había resuelto, y con él su lugar en el ranking y en la liquidación.

El código dejó de ser único. Hoy la identidad es el par predio + incidencia, y toda la resolución pasa por una sola función.

No salió gratis. Buscar por código a secas pasó a ser ambiguo, así que cualquier proceso que lea un código de un archivo del cliente tiene que desambiguar o se queda con un registro al azar. Los scripts que corren una sola vez sobre datos reales ahora abortan si el par no identifica exactamente una fila.

Cambiar la identidad de una entidad con años de datos encima obliga a revisar todo lo que la consulta. Es lo que más caro me salió aplicar tarde.

Lo que me quedó: el supuesto no se apoyaba en el contrato, se apoyaba en los datos que tenía hasta ese momento. Y que algo no aparezca en los datos no prueba que el dominio lo prohíba: puede estar esperando volumen.

Escribí esta y ocho decisiones más, con lo que costó cada una, en un caso de estudio público. Sin código y sin datos del cliente:
github.com/GriffithFan/carrot-caso-de-estudio

#ArquitecturaDeSoftware #Backend #PostgreSQL
```

---

## La imagen

**Archivo:** `docs/linkedin-post-01-imagen.png` (2400×3000, relación 4:5).
**Fuente editable:** `docs/linkedin-post-01-imagen.html` — se regenera con Chrome:

```text
chrome --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=2 \
  --window-size=1200,1500 --screenshot=docs/linkedin-post-01-imagen.png \
  file:///<ruta>/docs/linkedin-post-01-imagen.html
```

Usa la misma paleta y tipografía que el portfolio, así que si alguien entra al sitio después
de ver el posteo, reconoce el mismo mundo. El número de predio es inventado.

**Texto alternativo** (LinkedIn lo pide en "Agregar texto alternativo"):

```text
Diagrama en dos partes. Arriba, "antes": dos filas con el mismo código de predio y trabajos
distintos apuntan a un único registro, y una nota en naranja avisa que el segundo pisa al
primero y se pierde el técnico que lo resolvió. Abajo, "después": cada fila combina predio
más incidencia y apunta a su propio registro.
```

---

## Si lo querés más corto

Cortar el párrafo que empieza en «No salió gratis» y empalmar directo con «Cambiar la
identidad…». Se pierde la parte que detalla el costo, que es justamente lo que lo
distingue de un posteo de manual. Mi recomendación es dejarlo largo.

---

## Qué responder en los comentarios

**«¿Por qué no lo modelaste con clave compuesta desde el principio?»**
Porque en los datos de entonces no había un solo predio repetido y lo leí como que no
pasaba. El contrato sí lo permitía; lo que me faltaba era un caso que me lo mostrara. No
fue un descuido, fue un supuesto apoyado en la evidencia que había.

**«¿De qué cliente se trata?»**
No se nombra. El caso de estudio tampoco lo nombra, y eso es parte de por qué se puede
publicar.

**«¿Y si vuelve el mismo predio con la misma incidencia?»**
No pasa: la incidencia es el trabajo concreto, se abre una vez y se cierra. Lo que vuelve
es el predio, con una incidencia distinta.
