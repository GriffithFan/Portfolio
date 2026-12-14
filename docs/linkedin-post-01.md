# Posteo 1 — La clave única que no era única

> Primer posteo del perfil. Sale de la **decisión 2** del caso de estudio público
> (`github.com/GriffithFan/carrot-caso-de-estudio`).
>
> **Por qué esta y no otra.** De las nueve, es la única donde la consecuencia le cae a una
> persona y no al código: un técnico pierde el crédito de un trabajo que hizo. Eso se
> entiende sin ser programador, que es la mitad de tus contactos. Y termina en un error
> propio, no en un acierto: es lo que hace que un posteo técnico no suene a folleto.

---

## Formato

- Los **primeros dos renglones** son lo único que se ve antes del «ver más». El resto se
  lee sólo si esos dos funcionan.
- Renglón en blanco entre párrafos. LinkedIn no los agrega.
- El enlace **va en el cuerpo**, no en un comentario: lo de poner el link aparte para
  «no perder alcance» hace rato que no cambia nada y le resta claridad al posteo.
- Tres etiquetas al final, no diez.

---

## Texto para pegar

```text
Un técnico perdió el crédito de un trabajo que sí había hecho.

No fue un error de cálculo. Fue una decisión de modelado que yo había tomado un año antes, cuando el sistema tenía diez registros y todo parecía obvio.

El código de la escuela era la clave única. Un código, un registro. Tiene sentido: el código identifica a la escuela.

El problema es que el cliente abre trabajos distintos sobre la misma escuela a lo largo del tiempo. Un mantenimiento en marzo, una reingeniería en noviembre. Con el código como clave única, la única salida era reusar el registro y pisar el trabajo anterior.

Y pisarlo borraba el rastro de quién lo había hecho. Al archivar un predio ya facturado se perdía el técnico que lo había resuelto, y con él su lugar en el ranking y en la liquidación.

Lo corregimos: el código dejó de ser único. Hoy la identidad es el par código + incidencia, y toda la resolución pasa por una sola función.

No salió gratis. Buscar por código a secas pasó a ser ambiguo, así que cualquier proceso que lea un código de un archivo del cliente tiene que desambiguar o se queda con un registro al azar. Los scripts que corren una sola vez sobre datos reales ahora abortan si el par no identifica exactamente una fila.

Es la decisión que más me enseñó y la que más caro salió aplicar tarde. Cambiar la identidad de una entidad con años de datos encima obliga a revisar todo lo que la consulta.

Lo que me quedó: un identificador que viene de otro sistema identifica lo que a ese sistema le importa. No necesariamente lo que al mío le importa.

Escribí esta y ocho decisiones más, con lo que costó cada una, en un caso de estudio público. Sin código, sin datos del cliente:
github.com/GriffithFan/carrot-caso-de-estudio

#Arquitectura #Backend #PostgreSQL
```

---

## Si querés una versión más corta

Para la mitad de largo, cortar desde «No salió gratis» hasta «revisar todo lo que la
consulta», y empalmar directo con «Lo que me quedó». Se pierde la parte honesta —lo que
costó— que es justamente lo que lo distingue de un posteo de manual. Mi recomendación es
dejarlo largo.

---

## Qué responder en los comentarios

Si alguien pregunta por qué no se resolvió con una clave compuesta desde el principio: la
respuesta honesta es que cuando se modeló, el cliente todavía no abría incidencias
repetidas sobre el mismo establecimiento. El requisito apareció después. No fue un
descuido de diseño, fue un dominio que cambió.

Si alguien pregunta de qué cliente se trata: no se nombra. El caso de estudio tampoco lo
nombra, y eso es parte de por qué se puede publicar.
