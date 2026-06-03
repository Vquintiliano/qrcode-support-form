let video;
let canvas;
let scanning = false;
let qrCodeData = null;

window.addEventListener('load', () => {
    video = document.getElementById('video');
    canvas = document.getElementById('canvas');
    
    // Carregar dados salvos do localStorage
    loadSavedData();
});

// Iniciar câmera
document.getElementById('startBtn').addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'environment',
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }
        });
        
        video.srcObject = stream;
        scanning = true;
        
        document.getElementById('startBtn').style.display = 'none';
        document.getElementById('stopBtn').style.display = 'flex';
        
        setTimeout(scanQRCode, 500);
    } catch (err) {
        showError('Erro ao acessar a câmera: ' + err.message);
    }
});

// Parar câmera
document.getElementById('stopBtn').addEventListener('click', () => {
    const stream = video.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach(track => track.stop());
    
    scanning = false;
    
    document.getElementById('startBtn').style.display = 'flex';
    document.getElementById('stopBtn').style.display = 'none';
});

// Escanear QR Code
function scanQRCode() {
    if (!scanning) return;
    
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    try {
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert'
        });
        
        if (code) {
            qrCodeData = code.data;
            document.getElementById('stopBtn').click();
            showSuccess('QR Code lido com sucesso!');
            setTimeout(() => goToForm(), 1000);
            return;
        }
    } catch (err) {
        // Continua tentando
    }
    
    if (scanning) {
        requestAnimationFrame(scanQRCode);
    }
}

// Processar entrada manual
window.processManualInput = function() {
    const input = document.getElementById('manualInput').value.trim();
    
    if (!input) {
        showError('Por favor, digite um link ou QR Code');
        return;
    }
    
    qrCodeData = input;
    showSuccess('Link processado com sucesso!');
    setTimeout(() => goToForm(), 1000);
};

// Ir para o formulário
function goToForm() {
    document.getElementById('qrSection').classList.remove('active');
    document.getElementById('formSection').classList.add('active');
    
    // Limpar input manual
    document.getElementById('manualInput').value = '';
}

// Voltar para QR
window.backToQR = function() {
    document.getElementById('formSection').classList.remove('active');
    document.getElementById('qrSection').classList.add('active');
    document.getElementById('manualInput').value = '';
    qrCodeData = null;
};

// Enviar formulário
document.getElementById('supportForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        timestamp: new Date().toISOString(),
        userName: document.getElementById('userName').value,
        machineName: document.getElementById('machineName').value,
        problem: document.getElementById('problem').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        qrCodeData: qrCodeData
    };
    
    try {
        // Salvar localmente
        saveFormData(formData);
        
        // Tentar enviar para servidor (opcional)
        await sendToServer(formData);
        
        // Mostrar sucesso
        document.getElementById('supportForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
    } catch (err) {
        showError('Erro ao enviar: ' + err.message);
    }
});

// Salvar dados localmente
function saveFormData(data) {
    let records = JSON.parse(localStorage.getItem('supportRecords') || '[]');
    records.push(data);
    localStorage.setItem('supportRecords', JSON.stringify(records));
}

// Carregar dados salvos
function loadSavedData() {
    const records = JSON.parse(localStorage.getItem('supportRecords') || '[]');
    console.log(`Total de registros salvos: ${records.length}`);
}

// Enviar para servidor
async function sendToServer(data) {
    // Descomente e configure o endpoint do seu servidor
    /*
    const response = await fetch('/api/support', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error('Erro ao enviar para o servidor');
    }
    */
}

// Resetar aplicação
window.resetApp = function() {
    document.getElementById('supportForm').style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('supportForm').reset();
    document.getElementById('qrSection').classList.add('active');
    document.getElementById('formSection').classList.remove('active');
    qrCodeData = null;
};

// Mostrar erro
function showError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result error';
    resultDiv.textContent = '❌ ' + message;
    resultDiv.style.display = 'block';
    
    setTimeout(() => {
        resultDiv.style.display = 'none';
    }, 5000);
}

// Mostrar sucesso
function showSuccess(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.className = 'result';
    resultDiv.textContent = '✅ ' + message;
    resultDiv.style.display = 'block';
    
    setTimeout(() => {
        resultDiv.style.display = 'none';
    }, 5000);
}

// Carregar biblioteca jsQR
const script = document.createElement('script');
script.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
document.head.appendChild(script);