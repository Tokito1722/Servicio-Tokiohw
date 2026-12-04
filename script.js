// 2. ASISTENTE DE PRE-DIAGNÓSTICO DINÁMICO
    const catalogoServicios = {
        pc: [
            "Mantenimiento térmico y limpieza interna",
            "Reparación de hardware / fallas de encendido",
            "Reinstalación de Sistema Operativo y optimización",
            "Recuperación de datos (HDD / SSD)"
        ],
        celular: [
            "Cambio de módulo / pantalla",
            "Cambio de batería",
            "Cambio de placa o pin de carga",
            "Cambio de tapa trasera o parlante"
        ],
        consola: [
            "Mantenimiento preventivo y limpieza de refrigeración",
            "Flasheo (sujeto a modelo y versión) e instalación de juegos",
            "Reparación de placa / puertos / lectora"
        ]
    };

    const selectCategoria = document.getElementById('categoria-equipo');
    const selectServicio = document.getElementById('tipo-servicio');
    const inputModelo = document.getElementById('modelo-equipo');
    const btnGenerar = document.getElementById('btn-generar');
    const boxResultado = document.getElementById('box-resultado');
    const textoResumen = document.getElementById('texto-resumen');
    const btnWhatsapp = document.getElementById('btn-whatsapp');

    selectCategoria.addEventListener('change', () => {
        const categoria = selectCategoria.value;
        selectServicio.innerHTML = '<option value="">-- Seleccioná el servicio --</option>';

        if (categoria && catalogoServicios[categoria]) {
            selectServicio.disabled = false;
            catalogoServicios[categoria].forEach(servicio => {
                const opcion = document.createElement('option');
                opcion.value = servicio;
                opcion.textContent = servicio;
                selectServicio.appendChild(opcion);
            });
        } else {
            selectServicio.disabled = true;
            selectServicio.innerHTML = '<option value="">-- Primero elegí el equipo --</option>';
        }
    });

    btnGenerar.addEventListener('click', () => {
        const equipoTexto = selectCategoria.options[selectCategoria.selectedIndex].text;
        const servicio = selectServicio.value;
        // .trim() elimina espacios vacíos al principio y al final
        const modelo = inputModelo.value.trim();

        if (!selectCategoria.value || !servicio) {
            alert("Por favor, seleccioná el tipo de equipo y el servicio.");
            return;
        }

        // Operador ternario: si escribió un modelo lo agrega, si lo dejó vacío lo omite
        const detalleModelo = modelo ? ` (${modelo})` : "";
        const mensaje = `Hola! Quiero pedir presupuesto por: ${equipoTexto}${detalleModelo} - Servicio: ${servicio}.`;

        textoResumen.textContent = `Resumen listo: "${mensaje}" (Cotización sujeta a revisión del modelo).`;
        
        btnWhatsapp.href = `https://wa.me/5492612739852?text=${encodeURIComponent(mensaje)}`;
        boxResultado.style.display = 'block';
    });
    // 3. MANEJO DEL FORMULARIO DE CONTACTO
    const formulario = document.getElementById('form-contacto');
    const mensajeEnviado = document.getElementById('mensaje-enviado');

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const detalle = document.getElementById('equipo-detalle').value.trim();

        const textoWhatsapp = `Hola! Soy ${nombre}. Quiero hacer una consulta por: ${detalle}`;
        
        mensajeEnviado.textContent = `¡Gracias ${nombre}! Redirigiendo a WhatsApp...`;
        window.open(`https://wa.me/5492612739852?text=${encodeURIComponent(textoWhatsapp)}`, '_blank');
        
        formulario.reset();
    });