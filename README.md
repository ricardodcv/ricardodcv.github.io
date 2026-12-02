# ricardodcv.github.io

Página web personal y académica de Ricardo Cárdenas, estudiante de Matemáticas en la Pontificia Universidad Javeriana.

🌐 **Sitio:** https://ricardodcv.github.io

## Estructura

| Archivo | Descripción |
|---|---|
| `index.html` | Contenido de la página (en español e inglés) |
| `styles.css` | Estilos, organizados en secciones numeradas; la paleta y las fuentes están en las variables de `:root` |
| `script.js` | Idioma ES/EN, modo claro/oscuro, menú ☰, botón "volver arriba" y fórmulas KaTeX |
| `favicon.svg` | Ícono de la pestaña |
| `images/` | Imágenes (incluye `og-image.png`, la vista previa al compartir el enlace) |

## Cómo funciona el cambio de idioma

Cada texto se escribe dos veces, una por idioma, marcado con el atributo `lang`:

```html
<p lang="es">Próximamente.</p>
<p lang="en">Coming soon.</p>
```

`script.js` cambia el atributo `lang` de `<html>` y el CSS oculta el idioma inactivo. La elección se guarda en el navegador.

## Fórmulas matemáticas

La página carga [KaTeX](https://katex.org), así que se puede escribir LaTeX directamente en el HTML:

```html
<p>El lema de Yoneda: $\mathrm{Nat}(h_A, F) \cong F(A)$.</p>
<p>$$\operatorname{Hom}_{\mathcal{C}}(A, B)$$</p>
```

`$...$` va dentro del texto y `$$...$$` en una línea aparte.

## Modo oscuro

Los colores están definidos dos veces en `styles.css`: en `:root` (claro) y en `html[data-theme="dark"]` (oscuro). Al principio la página sigue el tema del sistema operativo; si el visitante pulsa ☾/☀, se recuerda su elección.

## Ver la página localmente

Abre `index.html` en el navegador, o levanta un servidor local:

```bash
python3 -m http.server
```

y entra a http://localhost:8000.

## Publicación

El sitio se publica automáticamente con GitHub Pages desde la rama `main`.
