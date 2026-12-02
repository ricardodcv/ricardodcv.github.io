# ricardodcv.github.io

Página web personal y académica de Ricardo Cárdenas, estudiante de Matemáticas en la Pontificia Universidad Javeriana.

🌐 **Sitio:** https://ricardodcv.github.io

## Estructura

| Archivo | Descripción |
|---|---|
| `index.html` | Contenido de la página (en español e inglés) |
| `styles.css` | Estilos, organizados en secciones numeradas; la paleta y las fuentes están en las variables de `:root` |
| `script.js` | Botón para cambiar entre español e inglés |
| `images/` | Imágenes |

## Cómo funciona el cambio de idioma

Cada texto se escribe dos veces, una por idioma, marcado con el atributo `lang`:

```html
<p lang="es">Próximamente.</p>
<p lang="en">Coming soon.</p>
```

`script.js` cambia el atributo `lang` de `<html>` y el CSS oculta el idioma inactivo. La elección se guarda en el navegador.

## Ver la página localmente

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server
```

y entra a http://localhost:8000.

## Publicación

El sitio se publica automáticamente con GitHub Pages desde la rama `main`.
