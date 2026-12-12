document.addEventListener('DOMContentLoaded', () => {
    const baseDeDatos = [
        {
            id: 1,
            nombre: 'Anillo Solitario Luz',
            descripcion: 'Anillo en oro blanco 18k con brillante central corte redondo',
            coleccion: 'Compromiso',
            precio: 1250.00,
            categoria: 'anillos',
            material: 'Oro Blanco 18k (750)',
            gema: 'Brillante natural 0.25 ct corte redondo',
            medidas: 'Peso: 3.2 g • Tallas 5 a 9',
            cierre: 'Engaste en 4 uñas de alta seguridad',
            imagen: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 2,
            nombre: 'Collar Luna Imperial',
            descripcion: 'Cadena fina en oro amarillo 18k con dije de perla natural',
            coleccion: 'Clásicos',
            precio: 420.00,
            categoria: 'collares',
            material: 'Oro Amarillo 18k',
            gema: 'Perla cultivada de agua dulce (8 mm)',
            medidas: 'Largo: 45 cm • Peso: 2.4 g',
            cierre: 'Broche reasa reforzado',
            imagen: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 3,
            nombre: 'Aretes Argollas Doradas',
            descripcion: 'Argollas medianas en oro rosado 18k con acabado brillante',
            coleccion: 'Esencia',
            precio: 340.00,
            categoria: 'aretes',
            material: 'Oro Rosado 18k hipoalergénico',
            gema: 'Pulido espejo sin piedras',
            medidas: 'Diámetro: 18 mm • Peso: 2.1 g',
            cierre: 'Bisagra oculta clic seguro',
            imagen: 'https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 4,
            nombre: 'Pulsera Riviere Cristal',
            descripcion: 'Pulsera en oro rosado 18k con engaste continuo de circonias',
            coleccion: 'Gala',
            precio: 490.00,
            categoria: 'pulseras',
            material: 'Plata 925 con baño de Oro Rosado 18k',
            gema: 'Circonias suizas talla brillante AAA',
            medidas: 'Largo: 17.5 cm • Peso: 6.8 g',
            cierre: 'Broche de cajón con doble seguro',
            imagen: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 5,
            nombre: 'Gargantilla Doble Aura',
            descripcion: 'Collar de doble cadena en oro 18k con eslabones delicados',
            coleccion: 'Nueva Colección',
            precio: 580.00,
            categoria: 'collares',
            material: 'Oro Amarillo 18k',
            gema: 'Eslabones diamantados reflectantes',
            medidas: 'Doble nivel: 40 cm y 45 cm • 3.5 g',
            cierre: 'Mosquetón con extensión de 3 cm',
            imagen: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 6,
            nombre: 'Aretes Zafiro y Diamantes',
            descripcion: 'Aretes colgantes en plata 925 con piedras azules y halos de luz',
            coleccion: 'Gala',
            precio: 610.00,
            categoria: 'aretes',
            material: 'Plata 925 bañada en Rodio blanco',
            gema: 'Zafiro azul lab-grown y halo de circonias',
            medidas: 'Alto: 22 mm • Peso: 4.0 g el par',
            cierre: 'Poste con mariposa de presión',
            imagen: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 7,
            nombre: 'Anillo Alianza Eterna',
            descripcion: 'Anillo en oro amarillo 18k con banda de brillantes engastados',
            coleccion: 'Eternidad',
            precio: 890.00,
            categoria: 'anillos',
            material: 'Oro Amarillo 18k',
            gema: '11 brillantes en engaste carril',
            medidas: 'Ancho: 2.5 mm • Peso: 2.9 g',
            cierre: 'Aro continuo ergonómico',
            imagen: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 8,
            nombre: 'Brazalete Doré',
            descripcion: 'Brazalete rígido en oro 18k laminado de acabado espejo',
            coleccion: 'Esencia',
            precio: 375.00,
            categoria: 'pulseras',
            material: 'Acero quirúrgico laminado en Oro 18k',
            gema: 'Acabado liso resistente al agua',
            medidas: 'Contorno interno: 60 x 50 mm • 11.2 g',
            cierre: 'Apertura lateral articulada',
            imagen: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 9,
            nombre: 'Anillo Esmeralda Imperial',
            descripcion: 'Anillo en oro amarillo 18k con gema verde central',
            coleccion: 'Alta Joyería',
            precio: 1480.00,
            categoria: 'anillos',
            material: 'Oro Amarillo 18k',
            gema: 'Esmeralda natural talla ovalada (0.60 ct)',
            medidas: 'Peso: 3.6 g • Tallas 5 a 9',
            cierre: 'Bisel protector artesanal',
            imagen: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 10,
            nombre: 'Collar de Perlas Clásico',
            descripcion: 'Hilo de perlas cultivadas seleccionadas con broche en plata',
            coleccion: 'Herencia',
            precio: 530.00,
            categoria: 'collares',
            material: 'Hilo de seda anudado y Plata 925',
            gema: 'Perlas cultivadas seleccionadas (7-7.5 mm)',
            medidas: 'Largo princesa: 45 cm • Peso: 24 g',
            cierre: 'Broche clásico de seguridad en plata',
            imagen: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 11,
            nombre: 'Aretes Espiral de Oro',
            descripcion: 'Par de aretes elegantes en oro 18k con diseño escultórico',
            coleccion: 'Clásicos',
            precio: 295.00,
            categoria: 'aretes',
            material: 'Oro Amarillo 18k',
            gema: 'Pulido brillante artesanal',
            medidas: 'Alto: 16 mm • Peso: 1.9 g el par',
            cierre: 'Tuerca de rosca segura para dama',
            imagen: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=85'
        },
        {
            id: 12,
            nombre: 'Pulsera Hilo de Oro',
            descripcion: 'Pulsera fina en oro 18k con eslabones delicados y cierre seguro',
            coleccion: 'Nueva Colección',
            precio: 320.00,
            categoria: 'pulseras',
            material: 'Oro Amarillo 18k',
            gema: 'Punto de luz central engastado',
            medidas: 'Largo ajustable: 16.5 a 19 cm • 1.9 g',
            cierre: 'Broche mosquetón en oro 18k',
            imagen: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='%23ffffff'/><defs><linearGradient id='oro' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' stop-color='%23f6e2b3'/><stop offset='50%' stop-color='%23c89d54'/><stop offset='100%' stop-color='%23996e2c'/></linearGradient></defs><ellipse cx='200' cy='155' rx='115' ry='68' fill='none' stroke='url(%23oro)' stroke-width='6'/><ellipse cx='200' cy='155' rx='115' ry='68' fill='none' stroke='%23fff8e7' stroke-width='1.5' stroke-dasharray='8 6'/><circle cx='200' cy='223' r='8' fill='url(%23oro)'/><circle cx='200' cy='223' r='3.5' fill='%23ffffff'/><circle cx='165' cy='218' r='4.5' fill='url(%23oro)'/><circle cx='235' cy='218' r='4.5' fill='url(%23oro)'/><path d='M193 87 L207 87 L204 94 L196 94 Z' fill='url(%23oro)'/></svg>"
        }
    ];

    let carrito = JSON.parse(localStorage.getItem('carritoVarillas')) || [];
    const DOMitems = document.querySelector('#items');
    const DOMcarrito = document.querySelector('#carrito');
    const DOMtotal = document.querySelector('#total');
    const DOMbotonVaciar = document.querySelector('#boton-vaciar');
    const DOMbotonComprar = document.querySelector('#boton-comprar');
    const DOMtablaCaracteristicas = document.querySelector('#tabla-caracteristicas');

    if (DOMtablaCaracteristicas) {
        DOMtablaCaracteristicas.innerHTML = '';
        baseDeDatos.forEach((joya) => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td class="px-3 font-weight-bold">${joya.nombre}</td>
                <td class="text-capitalize">${joya.categoria}</td>
                <td>${joya.material}</td>
                <td>${joya.gema}</td>
                <td>${joya.medidas}</td>
                <td>${joya.cierre}</td>
            `;
            DOMtablaCaracteristicas.appendChild(fila);
        });
    }

    const modalHTML = `
        <div id="modalCheckout" class="modal-checkout-backdrop">
            <div class="modal-checkout-card">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h3 class="mb-0">Finalizar Compra Online</h3>
                    <button type="button" id="cerrarModalCheckout" class="btn btn-sm text-muted" style="font-size: 1.2rem;">✕</button>
                </div>
                <p class="text-muted small mb-3">Complete sus datos para procesar su orden en <strong>Joyería Varillas — Chiclayo</strong>.</p>
                
                <div id="resumenCheckout" class="p-3 mb-3" style="background-color: #FAF9F6; border: 1px solid #E6E1DA; font-size: 0.85rem;"></div>

                <form id="formCompraWeb">
                    <div class="form-group">
                        <label class="small text-uppercase">Nombre y Apellidos</label>
                        <input type="text" id="clienteNombre" class="form-control rounded-0" placeholder="Ej. María Fernanda López" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group col-md-6">
                            <label class="small text-uppercase">DNI / CE</label>
                            <input type="text" id="clienteDni" class="form-control rounded-0" placeholder="8 dígitos" required>
                        </div>
                        <div class="form-group col-md-6">
                            <label class="small text-uppercase">Teléfono de contacto</label>
                            <input type="tel" id="clienteTelefono" class="form-control rounded-0" placeholder="979 000 000" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="small text-uppercase">Modalidad de Entrega</label>
                        <select id="clienteEntrega" class="form-control rounded-0" required>
                            <option value="Recojo en Boutique Chiclayo (Calle Elías Aguirre 745)">Recojo en Boutique Chiclayo (Calle Elías Aguirre 745)</option>
                            <option value="Delivery en Chiclayo / Pimentel / La Victoria">Delivery en Chiclayo / Pimentel / La Victoria</option>
                            <option value="Envío asegurado a nivel nacional">Envío asegurado a nivel nacional</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="small text-uppercase">Dirección (si aplica envío)</label>
                        <input type="text" id="clienteDireccion" class="form-control rounded-0" placeholder="Av. / Calle / Urbanización">
                    </div>
                    <div class="form-group">
                        <label class="small text-uppercase">Método de Pago</label>
                        <select id="clientePago" class="form-control rounded-0" required>
                            <option value="Tarjeta de Crédito / Débito">Tarjeta de Crédito / Débito</option>
                            <option value="Transferencia Bancaria (BCP / Interbank / BBVA)">Transferencia Bancaria (BCP / Interbank / BBVA)</option>
                            <option value="Pago en Boutique al recoger">Pago en Boutique al recoger</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-varillas btn-block mt-3">Confirmar Pedido Web</button>
                </form>
            </div>
        </div>

        <div id="modalFicha" class="modal-checkout-backdrop">
            <div class="modal-checkout-card">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h3 id="fichaTitulo" class="mb-0">Ficha Técnica</h3>
                    <button type="button" id="cerrarModalFicha" class="btn btn-sm text-muted" style="font-size: 1.2rem;">✕</button>
                </div>
                <div id="fichaContenido" class="small" style="line-height: 1.8;"></div>
                <div class="mt-4 d-flex justify-content-between">
                    <a href="caracteristicas.html" class="btn btn-varillas-outline">Ver todas las características</a>
                    <button type="button" id="btnFichaAgregar" class="btn btn-varillas">Añadir al carrito</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modalCheckout = document.getElementById('modalCheckout');
    const cerrarModalBtn = document.getElementById('cerrarModalCheckout');
    const formCompraWeb = document.getElementById('formCompraWeb');
    const resumenCheckout = document.getElementById('resumenCheckout');

    const modalFicha = document.getElementById('modalFicha');
    const cerrarModalFicha = document.getElementById('cerrarModalFicha');
    const fichaTitulo = document.getElementById('fichaTitulo');
    const fichaContenido = document.getElementById('fichaContenido');
    const btnFichaAgregar = document.getElementById('btnFichaAgregar');
    let joyaFichaActual = null;

    cerrarModalBtn.addEventListener('click', () => modalCheckout.classList.remove('abierto'));
    cerrarModalFicha.addEventListener('click', () => modalFicha.classList.remove('abierto'));

    btnFichaAgregar.addEventListener('click', () => {
        if (joyaFichaActual) {
            carrito.push(String(joyaFichaActual));
            guardarCarrito();
            renderizarCarrito();
            modalFicha.classList.remove('abierto');
        }
    });

    window.verCaracteristicas = function(id) {
        const joya = baseDeDatos.find(item => item.id === id);
        if (!joya) return;
        joyaFichaActual = joya.id;
        fichaTitulo.textContent = joya.nombre;
        fichaContenido.innerHTML = `
            <div class="text-center mb-3 p-2 border bg-white">
                <img src="${joya.imagen}" alt="${joya.nombre}" style="max-height: 150px; object-fit: contain;">
            </div>
            <p class="mb-2"><strong>Colección:</strong> ${joya.coleccion}</p>
            <p class="mb-2"><strong>Material / Pureza:</strong> ${joya.material}</p>
            <p class="mb-2"><strong>Gema / Acabado:</strong> ${joya.gema}</p>
            <p class="mb-2"><strong>Medidas y Peso:</strong> ${joya.medidas}</p>
            <p class="mb-2"><strong>Tipo de Cierre:</strong> ${joya.cierre}</p>
            <p class="mb-0"><strong>Incluye:</strong> Certificado de autenticidad Joyería Varillas (Chiclayo) y estuche de regalo.</p>
        `;
        modalFicha.classList.add('abierto');
    };

    const esPaginaInicio = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || window.location.pathname === '';
    const listaInicial = esPaginaInicio ? baseDeDatos.slice(0, 6) : baseDeDatos;

    function renderizarProductos(lista) {
        if (!DOMitems) return;
        DOMitems.innerHTML = '';

        lista.forEach((info) => {
            const miNodo = document.createElement('div');
            miNodo.classList.add('col-md-6', 'mb-4');

            miNodo.innerHTML = `
                <div class="card-joya">
                    <div class="img-wrapper">
                        <span class="badge-coleccion">${info.coleccion}</span>
                        <img src="${info.imagen}" alt="${info.nombre}">
                    </div>
                    <div class="card-body">
                        <div>
                            <h5 class="titulo-joya">${info.nombre}</h5>
                            <p class="material-joya">${info.descripcion}</p>
                        </div>
                        <div>
                            <div class="precio-joya mb-2">S/ ${info.precio.toFixed(2)}</div>
                            <button type="button" class="btn btn-link btn-sm text-muted mb-2 p-0" style="font-size: 0.75rem; text-decoration: underline;" onclick="verCaracteristicas(${info.id})">Ver características</button>
                            <button class="btn btn-varillas-outline btn-block btn-agregar" marcador="${info.id}">Añadir al carrito</button>
                        </div>
                    </div>
                </div>
            `;

            miNodo.querySelector('.btn-agregar').addEventListener('click', anyadirProductoAlCarrito);
            DOMitems.appendChild(miNodo);
        });
    }

    window.filtrarJoyas = function(categoria, botonActivo) {
        if (botonActivo) {
            document.querySelectorAll('.btn-varillas-outline').forEach(btn => btn.classList.remove('activo'));
            botonActivo.classList.add('activo');
        }

        if (categoria === 'todos') {
            renderizarProductos(baseDeDatos);
        } else {
            const filtrados = baseDeDatos.filter(item => item.categoria === categoria);
            renderizarProductos(filtrados);
        }
    };

    function anyadirProductoAlCarrito(evento) {
        carrito.push(evento.target.getAttribute('marcador'));
        guardarCarrito();
        renderizarCarrito();
    }

    function renderizarCarrito() {
        if (!DOMcarrito) return;
        DOMcarrito.textContent = '';
        const carritoSinDuplicados = [...new Set(carrito)];

        if (carritoSinDuplicados.length === 0) {
            DOMcarrito.innerHTML = '<li class="list-group-item text-muted text-center py-4">Su bolsita de compras está vacía.</li>';
        }

        carritoSinDuplicados.forEach((item) => {
            const miItem = baseDeDatos.filter((itemBaseDatos) => itemBaseDatos.id === parseInt(item));
            const numeroUnidadesItem = carrito.reduce((total, itemId) => itemId === item ? total += 1 : total, 0);

            const miNodo = document.createElement('li');
            miNodo.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center', 'px-0');
            miNodo.innerHTML = `
                <div>
                    <span class="font-weight-bold">${numeroUnidadesItem}x</span> ${miItem[0].nombre}
                    <br><small class="text-muted">S/ ${(miItem[0].precio * numeroUnidadesItem).toFixed(2)}</small>
                </div>
            `;

            const miBoton = document.createElement('button');
            miBoton.classList.add('btn', 'btn-sm', 'text-muted');
            miBoton.textContent = '✕';
            miBoton.dataset.item = item;
            miBoton.addEventListener('click', borrarItemCarrito);

            miNodo.appendChild(miBoton);
            DOMcarrito.appendChild(miNodo);
        });

        if (DOMtotal) DOMtotal.textContent = calcularTotal();
    }

    function borrarItemCarrito(evento) {
        const id = evento.target.dataset.item;
        const index = carrito.indexOf(id);
        if (index > -1) {
            carrito.splice(index, 1);
        }
        guardarCarrito();
        renderizarCarrito();
    }

    function calcularTotal() {
        return carrito.reduce((total, item) => {
            const miItem = baseDeDatos.filter((itemBaseDatos) => itemBaseDatos.id === parseInt(item));
            return total + miItem[0].precio;
        }, 0).toFixed(2);
    }

    function guardarCarrito() {
        localStorage.setItem('carritoVarillas', JSON.stringify(carrito));
    }

    if (DOMbotonVaciar) {
        DOMbotonVaciar.addEventListener('click', () => {
            carrito = [];
            guardarCarrito();
            renderizarCarrito();
        });
    }

    if (DOMbotonComprar) {
        DOMbotonComprar.addEventListener('click', () => {
            if (carrito.length === 0) {
                alert('Por favor, seleccione al menos una joya antes de finalizar su compra.');
                return;
            }

            const carritoSinDuplicados = [...new Set(carrito)];
            let htmlResumen = '<strong>Resumen de piezas:</strong><ul class="mb-2 pl-3 mt-1">';

            carritoSinDuplicados.forEach((item) => {
                const miItem = baseDeDatos.find((j) => j.id === parseInt(item));
                const cantidad = carrito.filter((id) => id === item).length;
                htmlResumen += `<li>${cantidad}x ${miItem.nombre} — S/ ${(miItem.precio * cantidad).toFixed(2)}</li>`;
            });

            htmlResumen += `</ul><div class="text-right font-weight-bold" style="color: #A68358;">Total: S/ ${calcularTotal()}</div>`;
            resumenCheckout.innerHTML = htmlResumen;
            modalCheckout.classList.add('abierto');
        });
    }

    formCompraWeb.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('clienteNombre').value;
        const entrega = document.getElementById('clienteEntrega').value;
        const pago = document.getElementById('clientePago').value;
        const codigoOrden = 'VAR-' + Math.floor(100000 + Math.random() * 900000);

        alert(
            `¡COMPRA CONFIRMADA EN JOYERÍA VARILLAS (CHICLAYO)!\n\n` +
            `N° de Orden: ${codigoOrden}\n` +
            `Cliente: ${nombre}\n` +
            `Total pagado: S/ ${calcularTotal()}\n` +
            `Entrega: ${entrega}\n` +
            `Método de pago: ${pago}\n\n` +
            `Gracias por su preferencia. Teléfono de contacto: (074) 234-890.`
        );

        carrito = [];
        guardarCarrito();
        renderizarCarrito();
        formCompraWeb.reset();
        modalCheckout.classList.remove('abierto');
    });

    renderizarProductos(listaInicial);
    renderizarCarrito();
});