const autoStatus = document.getElementById('auto-status');

// Detectar etapa automática según el calendario
function detectCurrentStage() {
    const now = new Date();
    const month = now.getMonth(); // 11 = Diciembre
    const day = now.getDate();

    if (month === 11 && (day === 24 || day === 25)) {
        autoStatus.textContent = '🔴 EN VIVO: ¡Santa está volando ahora!';
        return 'live';
    } else if (month === 11 && day >= 26) {
        autoStatus.textContent = '☕ ESTADO ACTUAL: Post-Recorrido (Misión cumplida)';
        return 'post';
    } else {
        autoStatus.textContent = '🛠️ ESTADO ACTUAL: La Previa en el Polo Norte';
        return 'pre';
    }
}

// Cambiar entre Previa, Recorrido y Post-Recorrido
function setStage(stage) {
    ['pre', 'live', 'post'].forEach(s => {
        document.getElementById(`stage-${s}`).classList.toggle('hidden', s !== stage);
        document.getElementById(`btn-${s}`).classList.toggle('active', s === stage);
    });
}

// Simulación animada del recorrido de Santa
const stopsData = [
    { city: "Polo Norte", gifts: "0M", cookies: "0" },
    { city: "Tokio", gifts: "450M", cookies: "120M" },
    { city: "Londres", gifts: "980M", cookies: "310M" },
    { city: "Nueva York", gifts: "1.500M", cookies: "540M" },
    { city: "Santiago", gifts: "1.950M", cookies: "720M" },
    { city: "Polo Norte", gifts: "2.100M", cookies: "850M" }
];

let flightInterval = null;
const simulateBtn = document.getElementById('simulate-btn');

function updateFlightStep(step) {
    const progress = document.getElementById('route-progress');
    const nodes = document.querySelectorAll('.stop-node');

    progress.style.width = `${(step / (stopsData.length - 1)) * 100}%`;

    nodes.forEach((node, idx) => {
        node.classList.toggle('visited', idx <= step);
        const dot = node.querySelector('.stop-dot');
        if (idx === step) {
            dot.textContent = '🛷';
        } else {
            const originalIcons = ['❄️', '🗼', '🏰', '🗽', '🏔️', '🏠'];
            dot.textContent = originalIcons[idx];
        }
    });

    document.getElementById('stat-city').textContent = stopsData[step].city;
    document.getElementById('stat-gifts').textContent = stopsData[step].gifts;
    document.getElementById('stat-cookies').textContent = stopsData[step].cookies;
}

simulateBtn.addEventListener('click', () => {
    if (flightInterval) clearInterval(flightInterval);
    let currentStep = 0;
    updateFlightStep(currentStep);
    simulateBtn.disabled = true;
    simulateBtn.textContent = '✨ Santa está volando...';

    flightInterval = setInterval(() => {
        currentStep++;
        updateFlightStep(currentStep);
        if (currentStep >= stopsData.length - 1) {
            clearInterval(flightInterval);
            simulateBtn.disabled = false;
            simulateBtn.textContent = '🔄 Volver a simular vuelo';
        }
    }, 1200);
});

// Iniciar en la etapa correspondiente al día de hoy
const initialStage = detectCurrentStage();
setStage(initialStage);
updateFlightStep(0);