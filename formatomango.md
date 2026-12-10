# PROMPT: DISEÑO EDITORIAL DE CURRÍCULUM (ESTILO MANGO)

Actúa como un diseñador UI/UX y director de arte editorial especializado en moda minimalista. Crea únicamente la plantilla de diseño y maquetación (HTML5 + CSS3 o Markdown con estilos CSS integrados) para un Currículum Vitae en formato A4 de una sola página, inspirado estrictamente en la estética, colores y tipografía de **Mango** (`https://shop.mango.com/es/es/search/mujer`).

---

## 1. PALETA DE COLORES EXCLUSIVA
- **Fondo principal (columna derecha):** Blanco puro (`#FFFFFF`).
- **Columna lateral / bloques de apoyo:** Arena / crudo cálido mediterráneo (`#F5F1EB`).
- **Textos principales y bordes de énfasis:** Negro carbón (`#121212` y `#131313`).
- **Textos secundarios, fechas y subtítulos:** Gris medio (`#424242` y `#737373`).
- **Etiquetas de habilidades (tags):** Gris neutro suave (`#ECECEC`).
- **Filetes y líneas divisorias:** Líneas muy finas (`1px solid #C7C7C7`).
- **Acento mínimo:** Rojo carmesí (`#BA0000`) reservado únicamente para una pequeña etiqueta superior.

---

## 2. ESTRUCTURA, GEOMETRÍA Y LAYOUT
- **Formato A4 exacto:** Contenedor principal de `width: 210mm; min-height: 297mm;` con reglas `@media print` (`@page { size: A4; margin: 0; }`, `print-color-adjust: exact;`) para exportar a PDF en una única hoja sin cortes.
- **Cuadrícula editorial:** Diseño en CSS Grid asimétrico de dos columnas (`34%` izquierda en color `#F5F1EB` y `66%` derecha en color `#FFFFFF`), con márgenes internos amplios y mucho espacio en blanco.
- **Bordes y formas:** Esquinas totalmente cuadradas (`border-radius: 0px`) en absolutamente todos los elementos (contenedores, etiquetas y marco de fotografía).
- **Acabado limpio:** Sin sombras (`box-shadow: none`), sin degradados y sin iconos decorativos recargados.

---

## 3. TIPOGRAFÍA (GOOGLE FONTS)
- **Titulares y nombre principal (`<h1>`, `<h2>`):** Fuente Serif clásica y editorial (como *Cormorant Garamond* o *Playfair Display*), en mayúsculas y con amplio espaciado entre letras (`letter-spacing: 0.14em` a `0.18em`).
- **Cuerpo de texto, puestos y fechas:** Fuente Sans-serif geométrica y ligera (como *Inter* o *DM Sans*, pesos `300`, `400` y `500`).

---

## 4. ENTREGABLE
Genera únicamente la plantilla visual vacía con textos de relleno (*placeholders* genéricos para contacto, perfil, experiencia, formación y competencias) lista para que yo inserte mi contenido posteriormente.