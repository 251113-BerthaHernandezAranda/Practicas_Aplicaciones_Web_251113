document.addEventListener("DOMContentLoaded", () => {
    const inputPais = document.getElementById("pais");
    const inputEstado = document.getElementById("estado");
    const inputCiudad = document.getElementById("ciudad");
    const inputCP = document.getElementById("codigoPostal");

    if (!inputPais || !inputEstado || !inputCiudad || !inputCP) return;

    let datosUbicacion = [];

    function vincularDatalist(inputId, datalistId) {
        const input = document.getElementById(inputId);
        let datalist = document.getElementById(datalistId);
        if (!datalist) {
            datalist = document.createElement("datalist");
            datalist.id = datalistId;
            document.body.appendChild(datalist);
        }
        input.setAttribute("list", datalistId);
        return datalist;
    }

    const datalistPais = vincularDatalist("pais", "listPaises");
    const datalistEstado = vincularDatalist("estado", "listEstados");
    const datalistCiudad = vincularDatalist("ciudad", "listCiudades");
    const datalistCP = vincularDatalist("codigoPostal", "listCP");

    function actualizarOpcionesDatalist(datalistElement, elementos) {
        datalistElement.innerHTML = "";
        elementos.forEach(item => {
            const option = document.createElement("option");
            option.value = typeof item === "string" ? item : item.nombre;
            datalistElement.appendChild(option);
        });
    }

    fetch("./data/domicilios.json")
        .then(response => {
            if (!response.ok) throw new Error("No se pudo cargar el archivo domicilios.json");
            return response.json();
        })
        .then(data => {
            datosUbicacion = data.paises || [];
            actualizarOpcionesDatalist(datalistPais, datosUbicacion);
        })
        .catch(err => console.error("Error al cargar domicilios.json:", err));

    inputPais.addEventListener("input", () => {
        const paisEncontrado = datosUbicacion.find(
            p => p.nombre.toLowerCase() === inputPais.value.trim().toLowerCase()
        );

        if (paisEncontrado) {
            actualizarOpcionesDatalist(datalistEstado, paisEncontrado.estados);
        } else {
            actualizarOpcionesDatalist(datalistEstado, []);
        }

        inputEstado.value = "";
        inputCiudad.value = "";
        inputCP.value = "";
        actualizarOpcionesDatalist(datalistCiudad, []);
        actualizarOpcionesDatalist(datalistCP, []);
    });

    inputEstado.addEventListener("input", () => {
        const paisEncontrado = datosUbicacion.find(
            p => p.nombre.toLowerCase() === inputPais.value.trim().toLowerCase()
        );
        if (!paisEncontrado) return;

        const estadoEncontrado = paisEncontrado.estados.find(
            e => e.nombre.toLowerCase() === inputEstado.value.trim().toLowerCase()
        );

        if (estadoEncontrado && estadoEncontrado.municipios) {
            actualizarOpcionesDatalist(datalistCiudad, estadoEncontrado.municipios);
        } else {
            actualizarOpcionesDatalist(datalistCiudad, []);
        }

        inputCiudad.value = "";
        inputCP.value = "";
        actualizarOpcionesDatalist(datalistCP, []);
    });

    inputCiudad.addEventListener("input", () => {
        const paisEncontrado = datosUbicacion.find(
            p => p.nombre.toLowerCase() === inputPais.value.trim().toLowerCase()
        );
        if (!paisEncontrado) return;

        const estadoEncontrado = paisEncontrado.estados.find(
            e => e.nombre.toLowerCase() === inputEstado.value.trim().toLowerCase()
        );
        if (!estadoEncontrado || !estadoEncontrado.municipios) return;

        const municipioEncontrado = estadoEncontrado.municipios.find(
            m => m.nombre.toLowerCase() === inputCiudad.value.trim().toLowerCase()
        );

        if (municipioEncontrado && municipioEncontrado.codigosPostales) {
            actualizarOpcionesDatalist(datalistCP, municipioEncontrado.codigosPostales);
            if (municipioEncontrado.codigosPostales.length === 1) {
                inputCP.value = municipioEncontrado.codigosPostales[0];
            }
        } else {
            actualizarOpcionesDatalist(datalistCP, []);
        }
    });
});