// Funcionalidad para imprimir o guardar como PDF
document.getElementById('printBtn').addEventListener('click', function() {
    window.print();
});

// Funcionalidad para descargar el HTML
document.getElementById('downloadBtn').addEventListener('click', function() {
    // Crear el contenido HTML completo para descargar
    const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CV - Julián Collado Hall</title>
    <style>
        ${getComputedStyles()}
    </style>
</head>
<body>
    ${document.querySelector('.container').outerHTML.replace(/<div class="action-buttons">[\s\S]*?<\/div>/, '')}
</body>
</html>`;

    // Crear blob y descargar
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV-Julian-Collado-Hall.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Función para obtener los estilos CSS inline
function getComputedStyles() {
    return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary-color: #2c3e50;
            --secondary-color: #3498db;
            --text-color: #333;
            --light-gray: #f4f4f4;
            --border-color: #ddd;
            --accent-color: #e74c3c;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: var(--text-color);
            background-color: #f9f9f9;
            padding: 20px;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
            background-color: white;
            padding: 40px;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
            border-radius: 8px;
        }

        .header {
            text-align: center;
            border-bottom: 3px solid var(--primary-color);
            padding-bottom: 25px;
            margin-bottom: 30px;
        }

        .name {
            font-size: 2.5em;
            color: var(--primary-color);
            font-weight: 700;
            margin-bottom: 10px;
            letter-spacing: 1px;
        }

        .title {
            font-size: 1.2em;
            color: var(--secondary-color);
            font-weight: 500;
            margin-bottom: 20px;
        }

        .contact-info {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
            margin-top: 15px;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 5px;
            font-size: 0.95em;
        }

        .contact-item .icon {
            font-size: 1.2em;
        }

        .contact-item a {
            color: var(--secondary-color);
            text-decoration: none;
        }

        .section {
            margin-bottom: 30px;
        }

        .section-title {
            font-size: 1.5em;
            color: var(--primary-color);
            border-bottom: 2px solid var(--secondary-color);
            padding-bottom: 8px;
            margin-bottom: 15px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .section-content {
            text-align: justify;
            line-height: 1.8;
            color: #444;
        }

        .education-item {
            margin-bottom: 20px;
        }

        .education-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            margin-bottom: 5px;
            flex-wrap: wrap;
        }

        .education-title {
            font-size: 1.2em;
            color: var(--primary-color);
            font-weight: 600;
        }

        .education-date {
            font-size: 0.95em;
            color: #666;
            font-weight: 500;
        }

        .education-institution {
            color: #555;
            margin-bottom: 10px;
            font-style: italic;
        }

        .project-item {
            margin-bottom: 25px;
        }

        .project-title {
            font-size: 1.15em;
            color: var(--primary-color);
            font-weight: 600;
            margin-bottom: 5px;
        }

        .project-subtitle {
            color: #666;
            font-style: italic;
            margin-bottom: 10px;
        }

        .bullet-list {
            margin-left: 25px;
            margin-top: 10px;
        }

        .bullet-list li {
            margin-bottom: 8px;
            line-height: 1.6;
            color: #444;
        }

        .bullet-list a {
            color: var(--secondary-color);
            text-decoration: none;
            font-weight: 500;
        }

        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
            margin-top: 15px;
        }

        .skill-category {
            background-color: var(--light-gray);
            padding: 15px;
            border-radius: 6px;
            border-left: 4px solid var(--secondary-color);
        }

        .skill-category-title {
            font-size: 1.1em;
            color: var(--primary-color);
            margin-bottom: 10px;
            font-weight: 600;
        }

        .languages {
            display: flex;
            gap: 30px;
            margin-top: 10px;
        }

        .languages p {
            font-size: 1.05em;
            color: #444;
        }

        .languages strong {
            color: var(--primary-color);
        }

        @media print {
            body {
                background-color: white;
                padding: 0;
            }

            .container {
                box-shadow: none;
                padding: 0;
                max-width: 100%;
            }

            a {
                color: #000;
                text-decoration: none;
            }
        }
    `;
}

// Animación suave al cargar la página
window.addEventListener('load', function() {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(function() {
        container.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// Efecto de scroll suave para las secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Añadir efecto hover en las secciones
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
    section.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    section.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Contador de palabras (opcional, para desarrollo)
function countWords() {
    const text = document.querySelector('.container').innerText;
    const wordCount = text.trim().split(/\s+/).length;
    console.log(`Total de palabras en el CV: ${wordCount}`);
}

// Función para validar enlaces
function validateLinks() {
    const links = document.querySelectorAll('a[href]');
    links.forEach(link => {
        if (link.href === '#' || link.href === window.location.href + '#') {
            console.warn('Enlace sin destino encontrado:', link.textContent);
        }
    });
}

// Ejecutar validaciones en desarrollo
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    countWords();
    validateLinks();
}

console.log('CV cargado correctamente ✓');
