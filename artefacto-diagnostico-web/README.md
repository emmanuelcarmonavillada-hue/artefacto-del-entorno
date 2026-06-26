# Validador de Produccion Rural

Mini-solucion web para validar datos basicos de produccion rural antes de guardar o reportar un registro.

## Objetivo

La pagina permite ingresar producto, cantidad, unidad de medida, dia de registro y responsable. Luego revisa si hay campos vacios, cantidades invalidas o fechas incorrectas, y muestra un diagnostico claro.

## Estructura

```text
artefacto-diagnostico-web/
├── README.md
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Como ejecutar

1. Abre `index.html` en tu navegador.
2. Completa el formulario.
3. Presiona **Validar registro**.
4. Revisa el mensaje en pantalla y, si quieres, abre la consola con `F12` o `Ctrl + Shift + I`.

## Validaciones implementadas

- Producto obligatorio.
- Cantidad obligatoria y numerica.
- Cantidad mayor que cero.
- Unidad de medida obligatoria.
- Dia de registro obligatorio.
- Fecha no futura.
- Responsable obligatorio.
- Advertencia si la cantidad supera `100000`.

## Casos de prueba

| Caso | Entrada | Resultado esperado |
| --- | --- | --- |
| 1 | Todos los campos validos | Mensaje de exito con resumen del registro |
| 2 | Producto vacio | Mensaje de error indicando que el producto es obligatorio |
| 3 | Cantidad con texto | Mensaje de error indicando que debe ser numerica |
| 4 | Cantidad en cero o negativa | Mensaje de error indicando que debe ser mayor que cero |
| 5 | Fecha futura | Mensaje de error indicando que la fecha no puede estar en el futuro |
| 6 | Cantidad muy alta | Mensaje de exito con advertencia |

## Reflexion final

1. **Que error fue mas dificil de detectar durante el desarrollo?**
   El error mas dificil fue detectar cuando una fecha parecia correcta, pero en realidad era futura o estaba mal formada.

2. **Que herramienta te ayudo mas a revisar el funcionamiento del proyecto?**
   La consola del navegador y las herramientas de inspeccion fueron las mas utiles para revisar datos y mensajes.

3. **Por que es importante validar los datos antes de procesarlos?**
   Porque evita registros incorrectos, reduce errores en reportes y ayuda a mantener informacion confiable.

4. **Que diferencia encontraste entre un error visible y un error logico?**
   Un error visible se nota en pantalla o en la consola; un error logico hace que el programa funcione, pero entregue un resultado incorrecto.

5. **Como podrias mejorar este artefacto en una siguiente version?**
   Podria guardar registros en una tabla, exportar resultados y agregar mas validaciones especificas por producto.

6. **Como se relaciona esta actividad con la creacion de paginas web reales?**
   Se relaciona porque en proyectos reales tambien se validan formularios, se muestran mensajes claros y se depura el comportamiento antes de publicar.

## Autor

Proyecto de practica para la actividad de aprendizaje 3.
