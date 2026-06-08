const productos = document.querySelectorAll(".producto");

const modal = document.getElementById("modalProducto");
const modalImagen = document.getElementById("modalImagen");
const modalNombre = document.getElementById("modalNombre");
const modalPrecio = document.getElementById("modalPrecio");
const modalDescripcion = document.getElementById("modalDescripcion");

const cerrar = document.querySelector(".cerrar");
const btnAgregarCarrito = document.getElementById("btnAgregarCarrito");

let productoActual = null;

if (productos.length > 0) {

    productos.forEach(producto => {

        producto.addEventListener("click", () => {

            modalImagen.src = producto.dataset.imagen;
            modalNombre.textContent = producto.dataset.nombre;
            modalPrecio.textContent = producto.dataset.precio;
            modalDescripcion.textContent = producto.dataset.descripcion;

            productoActual = {
                nombre: producto.dataset.nombre,
                precio: parseInt(
                    producto.dataset.precio
                        .replace("RD$", "")
                        .replace(",", "")
                ),
                imagen: producto.dataset.imagen
            };

            modal.style.display = "block";

        });

    });

}


if (cerrar) {

    cerrar.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

// Cerrar al hacer clic fuera

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});


let carrito = JSON.parse(
    localStorage.getItem("carrito")
) || [];

// Agregar producto

function agregarCarrito(nombre, precio, imagen) {

    carrito.push({
        nombre,
        precio,
        imagen
    });

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    actualizarContador();

    alert(nombre + " agregado al carrito");

}


if (btnAgregarCarrito) {

    btnAgregarCarrito.addEventListener("click", () => {

        if (!productoActual) return;

        agregarCarrito(
            productoActual.nombre,
            productoActual.precio,
            productoActual.imagen
        );

    });

}

function actualizarContador() {

    const contador =
        document.getElementById("contador");

    if (contador) {

        contador.textContent =
            carrito.length;

    }

}

actualizarContador();


function mostrarCarrito() {

    const lista =
        document.getElementById("listaCarrito");

    const totalHTML =
        document.getElementById("total");

    if (!lista) return;

    lista.innerHTML = "";

    let total = 0;

    carrito.forEach(producto => {

        lista.innerHTML += `

            <div class="item-carrito">

                <img src="${producto.imagen}" alt="${producto.nombre}">
                
                <h3>${producto.nombre}</h3>

                <p>RD$${producto.precio}</p>

            </div>

        `;

        total += producto.precio;

    });

    if (totalHTML) {

        totalHTML.textContent =
            "Total: RD$" + total;

    }

}

mostrarCarrito();


function vaciarCarrito() {

    localStorage.removeItem("carrito");

    carrito = [];

    mostrarCarrito();

    actualizarContador();

}