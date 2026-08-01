// ==========================================
// 1. ELEMENTOS GLOBALES Y SELECTORES
// ==========================================
const btnDesplegar = document.getElementById('btn-desplegar-header');
const panelDesplegable = document.getElementById('panel-desplegable');
const botonesNav = document.querySelectorAll('.nav-btn');
const botonesPanel = document.querySelectorAll('.nav-btn-panel'); // Botones internos del menú superior
const pantallas = document.querySelectorAll('.pantalla');

// ==========================================
// 2. LÓGICA DEL PANEL DESPLEGABLE (HEADER)
// ==========================================
btnDesplegar.addEventListener('click', () => {
    // Alterna la clase 'abierto' para subir o bajar el menú
    panelDesplegable.classList.toggle('abierto');
    
    // Cambia el ícono de las tres rayitas por una X y viceversa
    const icono = btnDesplegar.querySelector('i');
    if (panelDesplegable.classList.contains('abierto')) {
        icono.className = "fa-solid fa-xmark"; // Muestra la X
    } else {
        icono.className = "fa-solid fa-bars";  // Vuelve a las 3 líneas
    }
});

// ==========================================
// 3. LÓGICA DE NAVEGACIÓN UNIFICADA
// ==========================================
function cambiarPantalla(pantallaId) {
    // A) Resetear los botones de la barra inferior (quitar azul activo)
    botonesNav.forEach(b => b.classList.remove('activo'));
    
    // B) Ocultar todas las pantallas del medio
    pantallas.forEach(p => p.classList.remove('activa'));

    // C) Mostrar la pantalla seleccionada
    const pantallaObjetivo = document.getElementById(pantallaId);
    if (pantallaObjetivo) {
        pantallaObjetivo.classList.add('activa');
    }

    // D) Cierre automático del menú superior y restauración del icono de 3 rayas
    if (panelDesplegable && panelDesplegable.classList.contains('abierto')) {
        panelDesplegable.classList.remove('abierto');
        const icono = btnDesplegar.querySelector('i');
        if (icono) icono.className = "fa-solid fa-bars";
    }
}

// Eventos para la barra de navegación inferior (Bottom Nav)
botonesNav.forEach(boton => {
    boton.addEventListener('click', () => {
        boton.classList.add('activo');
        const pantallaId = boton.getAttribute('data-pantalla');
        cambiarPantalla(pantallaId);
    });
});

// Eventos para los accesos rápidos del panel superior (Menú Desplegable)
botonesPanel.forEach(boton => {
    boton.addEventListener('click', () => {
        const pantallaId = boton.getAttribute('data-pantalla');
        cambiarPantalla(pantallaId);
        
        // Opcional: si la pantalla destino está en la barra inferior, le pintamos el azul de activo
        const botonNavCorrespondiente = document.querySelector(`.nav-btn[data-pantalla="${pantallaId}"]`);
        if (botonNavCorrespondiente) {
            botonNavCorrespondiente.classList.add('activo');
        }
    });
});

// ==========================================
// 4. LOGICA - RESPIRACIÓN GUIADA 4-7-8
// ==========================================
const btnRespiracion = document.getElementById('btn-comenzar-respiracion');
const estadoRespiracion = document.getElementById('estado-respiracion');
const contadorRespiracion = document.getElementById('contador-respiracion');
const circuloAnimado = document.getElementById('circulo-animado');

let intervaloRespiracion;
let respirando = false;

function iniciarCicloRespiracion() {
    let fase = 'inhalar'; // fases: inhalar (4s), retener (7s), exhalar (8s)
    let tiempo = 4;

    function ejecutarSegundo() {
        contadorRespiracion.textContent = tiempo;
        
        if (tiempo === 0) {
            if (fase === 'inhalar') {
                fase = 'retener';
                tiempo = 7;
                estadoRespiracion.textContent = "Retener";
                estadoRespiracion.style.backgroundColor = "var(--alerta-fondo)";
                estadoRespiracion.style.color = "var(--alerta-texto)";
                circuloAnimado.className = "circulo-respiracion retener";
            } else if (fase === 'retener') {
                fase = 'exhalar';
                tiempo = 8;
                estadoRespiracion.textContent = "Exhalar";
                estadoRespiracion.style.backgroundColor = "var(--error-fondo)";
                estadoRespiracion.style.color = "var(--error-texto)";
                circuloAnimado.className = "circulo-respiracion exhalar";
            } else {
                fase = 'inhalar';
                tiempo = 4;
                estadoRespiracion.textContent = "Inhalar";
                estadoRespiracion.style.backgroundColor = "var(--exito-fondo)";
                estadoRespiracion.style.color = "var(--exito-texto)";
                circuloAnimado.className = "circulo-respiracion inhalar";
            }
        } else {
            tiempo--;
        }
    }

    estadoRespiracion.textContent = "Inhalar";
    estadoRespiracion.style.backgroundColor = "var(--exito-fondo)";
    estadoRespiracion.style.color = "var(--exito-texto)";
    circuloAnimado.className = "circulo-respiracion inhalar";
    ejecutarSegundo();
    
    intervaloRespiracion = setInterval(ejecutarSegundo, 1000);
}

if (btnRespiracion) {
    btnRespiracion.addEventListener('click', () => {
        if (!respirando) {
            respirando = true;
            btnRespiracion.textContent = "Detener";
            iniciarCicloRespiracion();
        } else {
            respirando = false;
            btnRespiracion.textContent = "Comenzar";
            clearInterval(intervaloRespiracion);
            estadoRespiracion.textContent = "Listo";
            estadoRespiracion.style.backgroundColor = "var(--borde-sutil)";
            estadoRespiracion.style.color = "var(--texto-secundario)";
            contadorRespiracion.textContent = "0";
            circuloAnimado.className = "circulo-respiracion";
        }
    });
}

// ==========================================
// 5. LOGICA - TEMPORIZADOR DE ENFRIAMIENTO
// ==========================================
const botonesTiempo = document.querySelectorAll('.btn-tiempo');
const relojDisplay = document.getElementById('reloj-enfriamiento');
const btnEnfriamiento = document.getElementById('btn-iniciar-enfriamiento');

let intervaloEnfriamiento;
let enfriando = false;
let tiempoRestante = 20 * 60; // 20 minutos por defecto

botonesTiempo.forEach(btn => {
    btn.addEventListener('click', () => {
        if (enfriando) return; 
        
        document.querySelector('.btn-tiempo.active').classList.remove('active');
        btn.classList.add('active');
        
        const mins = parseInt(btn.getAttribute('data-minutos'));
        tiempoRestante = mins * 60;
        relojDisplay.textContent = `${mins}:00`;
    });
});

if (btnEnfriamiento) {
    btnEnfriamiento.addEventListener('click', () => {
        if (!enfriando) {
            enfriando = true;
            btnEnfriamiento.textContent = "Pausar";
            
            intervaloEnfriamiento = setInterval(() => {
                tiempoRestante--;
                
                let minutos = Math.floor(tiempoRestante / 60);
                let segundos = tiempoRestante % 60;
                
                if (segundos < 10) segundos = '0' + segundos;
                
                relojDisplay.textContent = `${minutos}:${segundos}`;
                
                if (tiempoRestante <= 0) {
                    clearInterval(intervaloEnfriamiento);
                    relojDisplay.textContent = "00:00";
                    btnEnfriamiento.textContent = "Iniciar Enfriamiento";
                    enfriando = false;
                    alert("Tiempo de enfriamiento completado. Tu mente está lista.");
                }
            }, 1000);
        } else {
            enfriando = false;
            btnEnfriamiento.textContent = "Iniciar Enfriamiento";
            clearInterval(intervaloEnfriamiento);
        }
    });
}

// ==========================================
// 6. LÓGICA DE PERSONALIZACIÓN DEL FORMULARIO
// ==========================================
const inputFormulario = document.getElementById('input-url-formulario');
const btnGuardarConfig = document.getElementById('btn-guardar-config');
const btnReporteAnonimo = document.getElementById('btn-reporte-anonimo'); // Botón de la pantalla herramientas

// Link genérico por si todavía no configuraron ninguno
const FORMULARIO_DEFAULT = "https://forms.google.com"; 

function cargarFormulario() {
    // Busca si ya hay un link guardado en la memoria del celular
    const urlGuardada = localStorage.getItem('url_formulario_colegio') || FORMULARIO_DEFAULT;
    
    // Si el usuario está parado en la pantalla de Ajustes, le muestra el link actual en el input
    if (inputFormulario) {
        inputFormulario.value = urlGuardada === FORMULARIO_DEFAULT ? "" : urlGuardada;
    }
    
    // Le clava el link guardado al botón de reportes de la pantalla herramientas
    if (btnReporteAnonimo) {
        btnReporteAnonimo.setAttribute('href', urlGuardada);
    }
}

if (btnGuardarConfig) {
    btnGuardarConfig.addEventListener('click', () => {
        const nuevaUrl = inputFormulario.value.trim();
        
        if (nuevaUrl === "") {
            alert("Por favor, ingresá una URL válida.");
            return;
        }
        
        // Guarda el link de forma permanente en el dispositivo
        localStorage.setItem('url_formulario_colegio', nuevaUrl);
        
        // Lo aplica al botón inmediatamente sin reiniciar la app
        if (btnReporteAnonimo) {
            btnReporteAnonimo.setAttribute('href', nuevaUrl);
        }
        
        alert("¡Configuración guardada con éxito para tu institución!");
    });
}

// Corre la carga apenas abre la app para verificar memorias previas
cargarFormulario();















// ==========================================
// 8. LÓGICA DEL MÓDULO DE REGULACIÓN CORPORAL (PSICOMOTRICIDAD)
// ==========================================

// Base de datos de rutinas
const RUTINAS_EMOCIONALES = {
    ansiedad: {
        titulo: "Regulación para la Ansiedad",
        escaneo: [
            "¿Sentís el corazón acelerado o la respiración agitada?",
            "¿Tenés inquietud o ganas de mover constantemente las piernas?",
            "¿Notás tensión en hombros, cuello o mandíbula?"
        ],
        rutina: [
            "Relajación Progresiva: Apretar fuertemente los puños y hombros durante 5 segundos y soltar de golpe.",
            "Realizar una caminata consciente durante 1 minuto observando el apoyo de cada pie.",
            "Volver a aflojar los brazos dejando que cuelguen sueltos a los costados del cuerpo."
        ]
    },
    enojo: {
        titulo: "Descompresión del Enojo",
        escaneo: [
            "¿Tenés la mandíbula apretada o los dientes cerrados con fuerza?",
            "¿Sentís los puños cerrados o los brazos rígidos?",
            "¿Notás calor o la cara tensa?"
        ],
        rutina: [
            "Relajación muscular: Elevar los hombros hacia las orejas 5 segundos y soltarlos pesadamente.",
            "Movilidad articular lenta: Hacer rotaciones suaves de cuello y círculos grandes con los hombros.",
            "Elongación global: Estirar los brazos hacia arriba, inclinar el tronco a los lados y aflojar."
        ]
    },
    frustracion: {
        titulo: "Enfoque y Equilibrio ante la Frustración",
        escaneo: [
            "¿Notás una acumulación de tensión o impulso de reaccionar?",
            "¿Sentís la espalda o el cuello rígidos?",
            "¿Tu mente se siente abrumada o acelerada?"
        ],
        rutina: [
            "Ejercicio de Equilibrio: Mantenerse sobre un solo pie durante 20 segundos para enfocar la mente (luego cambiar de pie).",
            "Movilidad articular lenta de muñecas y cuello para liberar la rigidez.",
            "Realizar una pausa corporal en silencio sintiendo el peso del cuerpo sobre el piso."
        ]
    },
    miedo: {
        titulo: "Anclaje Corporal ante el Miedo",
        escaneo: [
            "¿Sentís opresión o sobresalto corporal?",
            "¿Tenés el cuerpo rígido o congelado?",
            "¿Notás la respiración superficial?"
        ],
        rutina: [
            "Caminata consciente: Caminar lentamente durante 1 minuto sintiendo el contacto firme de los talones y dedos en el suelo.",
            "Ejercicios de equilibrio sobre una pierna para centrar la atención y bajar la alerta.",
            "Relajación progresiva aflojando hombros, rostro y manos."
        ]
    },
    tristeza: {
        titulo: "Activación Suave ante la Tristeza",
        escaneo: [
            "¿Sentís la postura encorvada o pesada?",
            "¿Notás baja energía corporal o falta de movimiento?",
            "¿Sentís el rostro caído o los hombros hacia adelante?"
        ],
        rutina: [
            "Registro de postura: Erguir suavemente la columna sin forzar.",
            "Movilidad articular suave: Girar hombros hacia atrás, mover brazos y estirar el cuello hacia los lados.",
            "Caminata lenta observando cómo la postura erguida cambia la entrada de aire a los pulmones."
        ]
    },
    angustia: {
        titulo: "Alivio Corporal de la Angustia",
        escaneo: [
            "¿Sentís opresión en el pecho o en la garganta?",
            "¿Tenés rigidez en las manos o en los brazos?",
            "¿Te cuesta identificar exactamente lo que siente tu cuerpo?"
        ],
        rutina: [
            "Automasaje: Presionar suavemente con el pulgar la palma de la mano opuesta y masajear los antebrazos.",
            "Realizar estiramientos suaves de espalda e inclinaciones laterales.",
            "Relajación progresiva de frente, ojos y mandíbula."
        ]
    },
    alegria: {
        titulo: "Canalización Positiva de la Alegría",
        escaneo: [
            "¿Sentís mucha energía o ganas de moverte?",
            "¿Tu corazón está activado con emociones positivas?",
            "¿Notás soltura en los músculos?"
        ],
        rutina: [
            "Ejercicios de coordinación y equilibrio para poner a prueba el cuerpo.",
            "Movimientos libres o ritmo corporal durante 1 minuto para expresar la energía.",
            "Registrar corporalmente lo bien que se siente el organismo en estado de bienestar."
        ]
    },
    felicidad: {
        titulo: "Conciencia y Anclaje del Bienestar",
        escaneo: [
            "¿Sentís una postura abierta y ligera?",
            "¿Tu cuerpo se percibe relajado y expansivo?",
            "¿Cómo se siente tu respiración en este momento?"
        ],
        rutina: [
            "Conciencia corporal: Observar la postura erguida y la respiración fluida.",
            "Elongaciones globales para extender los músculos relajadamente.",
            "Caminata consciente apreciando la sensación de calma física para recordarla a futuro."
        ]
    }
};

let pulsoInicialBPM = 0;
let pulsoFinalBPM = 0;
let emocionSeleccionada = "";

// Elementos
const btnIniciarRegulacion = document.getElementById('btn-iniciar-regulacion');
const contenedorCircuito = document.getElementById('circuito-regulacion');

const pasoPulsoInicial = document.getElementById('paso-pulso-inicial');
const pasoEmocion = document.getElementById('paso-emocion');
const pasoEjercicio = document.getElementById('paso-ejercicio');
const pasoEvaluacion = document.getElementById('paso-evaluacion');

// --- 1. INICIAR MÓDULO ---
if (btnIniciarRegulacion && contenedorCircuito) {
    btnIniciarRegulacion.addEventListener('click', (e) => {
        e.preventDefault();
        contenedorCircuito.classList.remove('oculto');
        contenedorCircuito.style.display = 'block';
        btnIniciarRegulacion.style.display = 'none';
        pasoPulsoInicial.classList.remove('oculto');
    });
}

// --- 2. CRONÓMETROS ---
function iniciarCronometroPulso(idTimer, idInputArea, idBtnStart) {
    const timerElem = document.getElementById(idTimer);
    const inputArea = document.getElementById(idInputArea);
    const btnStart = document.getElementById(idBtnStart);
    
    let tiempo = 6;
    timerElem.textContent = "06";
    btnStart.disabled = true;

    const intervalo = setInterval(() => {
        tiempo--;
        timerElem.textContent = tiempo < 10 ? `0${tiempo}` : tiempo;

        if (tiempo <= 0) {
            clearInterval(intervalo);
            timerElem.textContent = "¡Tiempo!";
            btnStart.disabled = false;
            inputArea.classList.remove('oculto');
            inputArea.style.display = 'block';
        }
    }, 1000);
}

const btnStartPulso1 = document.getElementById('btn-start-pulso-1');
if (btnStartPulso1) {
    btnStartPulso1.addEventListener('click', () => {
        iniciarCronometroPulso('timer-pulso-1', 'input-pulso-1-area', 'btn-start-pulso-1');
    });
}

const btnGuardarPulso1 = document.getElementById('btn-guardar-pulso-1');
const inputPulsaciones1 = document.getElementById('pulsaciones-1');
const divResultadoPulso1 = document.getElementById('resultado-pulso-1');
const btnIrPaso2 = document.getElementById('btn-ir-paso-2');

if (btnGuardarPulso1) {
    btnGuardarPulso1.addEventListener('click', () => {
        const val = parseInt(inputPulsaciones1.value);
        if (isNaN(val) || val <= 0) {
            alert("Por favor ingresá una cantidad válida de pulsaciones.");
            return;
        }

        pulsoInicialBPM = val * 10;
        let estado = pulsoInicialBPM > 90 ? "elevado (activación de alerta)" : "relajado o en estado base";

        divResultadoPulso1.innerHTML = `Pulsaciones estimadas: <strong>${pulsoInicialBPM} BPM</strong>. Tu organismo está <em>${estado}</em>.`;
        divResultadoPulso1.style.display = 'block';
        btnIrPaso2.classList.remove('oculto');
    });
}

if (btnIrPaso2) {
    btnIrPaso2.addEventListener('click', () => {
        pasoPulsoInicial.classList.add('oculto');
        pasoEmocion.classList.remove('oculto');
    });
}

// --- 3. ELECCIÓN EMOCIÓN Y PASO 3 ---
const botonesEmocion = document.querySelectorAll('.btn-emocion');
const tituloEjercicio = document.getElementById('titulo-ejercicio-emocion');
const listaEscaneo = document.getElementById('lista-escaneo');
const listaRutina = document.getElementById('lista-rutina');
const btnIrPaso4 = document.getElementById('btn-ir-paso-4');

botonesEmocion.forEach(btn => {
    btn.addEventListener('click', () => {
        emocionSeleccionada = btn.getAttribute('data-emocion');
        const datosRutina = RUTINAS_EMOCIONALES[emocionSeleccionada];

        if (datosRutina) {
            tituloEjercicio.textContent = datosRutina.titulo;
            
            listaEscaneo.innerHTML = "";
            datosRutina.escaneo.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                listaEscaneo.appendChild(li);
            });

            listaRutina.innerHTML = "";
            datosRutina.rutina.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                listaRutina.appendChild(li);
            });

            pasoEmocion.classList.add('oculto');
            pasoEjercicio.classList.remove('oculto');
        }
    });
});

if (btnIrPaso4) {
    btnIrPaso4.addEventListener('click', () => {
        pasoEjercicio.classList.add('oculto');
        pasoEvaluacion.classList.remove('oculto');
    });
}

// --- 4. CRONÓMETRO 2 Y FINAL ---
const btnStartPulso2 = document.getElementById('btn-start-pulso-2');
if (btnStartPulso2) {
    btnStartPulso2.addEventListener('click', () => {
        iniciarCronometroPulso('timer-pulso-2', 'input-pulso-2-area', 'btn-start-pulso-2');
    });
}

const btnCalcularComparativa = document.getElementById('btn-calcular-comparativa');
const inputPulsaciones2 = document.getElementById('pulsaciones-2');
const boxComparativa = document.getElementById('box-comparativa');
const textoComparativa = document.getElementById('texto-comparativa');

if (btnCalcularComparativa) {
    btnCalcularComparativa.addEventListener('click', () => {
        const val = parseInt(inputPulsaciones2.value);
        if (isNaN(val) || val <= 0) {
            alert("Por favor ingresá una cantidad válida de pulsaciones.");
            return;
        }

        pulsoFinalBPM = val * 10;
        const diferencia = pulsoInicialBPM - pulsoFinalBPM;

        let mensajeDiferencia = "";
        if (diferencia > 0) {
            mensajeDiferencia = `¡Excelente! Lograste disminuir tu frecuencia cardíaca en <strong>${diferencia} BPM</strong> (de ${pulsoInicialBPM} BPM a ${pulsoFinalBPM} BPM). Esto demuestra que las técnicas corporales bajaron la activación de tu sistema nervioso.`;
        } else if (diferencia === 0) {
            mensajeDiferencia = `Mantuviste tu frecuencia en <strong>${pulsoFinalBPM} BPM</strong>. Tu cuerpo logró estabilizarse sin aumentar la tensión.`;
        } else {
            mensajeDiferencia = `Tu frecuencia actual es de <strong>${pulsoFinalBPM} BPM</strong>. Es normal si estabas en movimiento durante los ejercicios. Lo importante es que lograste registrar el estado de tu cuerpo.`;
        }

        textoComparativa.innerHTML = mensajeDiferencia;
        boxComparativa.classList.remove('oculto');
    });
}

const escalaEmocional = document.getElementById('escala-emocional');
const valEscala = document.getElementById('val-escala');
if (escalaEmocional && valEscala) {
    escalaEmocional.addEventListener('input', (e) => {
        valEscala.textContent = e.target.value;
    });
}

const btnFinalizarCircuito = document.getElementById('btn-finalizar-circuito');
if (btnFinalizarCircuito) {
    btnFinalizarCircuito.addEventListener('click', () => {
        pasoEvaluacion.classList.add('oculto');
        contenedorCircuito.style.display = 'none';
        contenedorCircuito.classList.add('oculto');
        btnIniciarRegulacion.style.display = 'block';

        inputPulsaciones1.value = "";
        inputPulsaciones2.value = "";
        divResultadoPulso1.style.display = 'none';
        btnIrPaso2.classList.add('oculto');
        document.getElementById('input-pulso-1-area').style.display = 'none';
        document.getElementById('input-pulso-2-area').style.display = 'none';
        boxComparativa.classList.add('oculto');
        document.getElementById('timer-pulso-1').textContent = "06";
        document.getElementById('timer-pulso-2').textContent = "06";
        
        alert("¡Registro completado! Gracias por cuidar tu bienestar corporal y emocional.");
    });
}