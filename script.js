// script.js

document.addEventListener('DOMContentLoaded', () => {

    const renderizarPropiedades = (propiedades, contenedorId) => {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor) return;

        let html = '';
        propiedades.forEach(propiedad => {
            const fumarPermitido = propiedad.smoke ? 
                `<p class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</p>` :
                `<p class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</p>`;

            const mascotasPermitidas = propiedad.pets ? 
                `<p class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</p>` :
                `<p class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</p>`;

            html += `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${propiedad.src}" class="card-img-top" alt="${propiedad.nombre}">
                        <div class="card-body">
                            <h5 class="card-title">${propiedad.nombre}</h5>
                            <p class="card-text">${propiedad.descripcion}</p>
                            <p><i class="fas fa-map-marker-alt"></i> ${propiedad.ubicacion}</p>
                            <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} Habitaciones | <i class="fas fa-bath"></i> ${propiedad.banos} Baños</p>
                            <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
                            ${fumarPermitido}
                            ${mascotasPermitidas}
                        </div>
                    </div>
                </div>
            `;
        });
        contenedor.innerHTML = html;
    };

    const path = window.location.pathname;

    if (path.includes('index.html') || path === '/') {
        // Renderizar solo 3 propiedades en la página principal
        const propiedadesVentaHome = propiedades_venta.slice(0, 3);
        const propiedadesAlquilerHome = propiedades_alquiler.slice(0, 3);
        renderizarPropiedades(propiedadesVentaHome, 'propiedades-venta-container');
        renderizarPropiedades(propiedadesAlquilerHome, 'propiedades-alquiler-container');
    } else if (path.includes('propiedades_venta.html')) {
        // Renderizar todas las propiedades en la página de ventas
        renderizarPropiedades(propiedades_venta, 'propiedades-venta-container');
    } else if (path.includes('propiedades_alquiler.html')) {
        // Renderizar todas las propiedades en la página de alquiler
        renderizarPropiedades(propiedades_alquiler, 'propiedades-alquiler-container');
    }

});