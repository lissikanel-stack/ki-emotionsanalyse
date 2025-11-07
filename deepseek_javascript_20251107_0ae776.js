// 1. Blob Background Animation
class BlobBackground {
    constructor() {
        this.canvas = document.getElementById('blobCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.points = [];
        this.mouse = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.resize();
        this.createPoints();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createPoints() {
        this.points = [];
        const numPoints = 6;
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(this.canvas.width, this.canvas.height) * 0.3;

        for (let i = 0; i < numPoints; i++) {
            const angle = (i / numPoints) * Math.PI * 2;
            this.points.push({
                x: centerX + Math.cos(angle) * radius,
                y: centerY + Math.sin(angle) * radius,
                originX: centerX + Math.cos(angle) * radius,
                originY: centerY + Math.sin(angle) * radius,
                noiseOffset: Math.random() * 1000
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update points with mouse influence
        this.points.forEach(point => {
            const dx = this.mouse.x - point.x;
            const dy = this.mouse.y - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 200;
            
            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                point.x -= dx * force * 0.1;
                point.y -= dy * force * 0.1;
            }
            
            // Return to origin slowly
            point.x += (point.originX - point.x) * 0.05;
            point.y += (point.originY - point.y) * 0.05;
            
            // Add some noise
            point.noiseOffset += 0.01;
            point.x += Math.sin(point.noiseOffset) * 2;
            point.y += Math.cos(point.noiseOffset) * 2;
        });

        // Draw blob
        this.ctx.fillStyle = 'rgba(248, 248, 248, 0.8)';
        this.ctx.beginPath();
        
        this.points.forEach((point, i) => {
            const nextPoint = this.points[(i + 1) % this.points.length];
            const prevPoint = this.points[i > 0 ? i - 1 : this.points.length - 1];
            
            if (i === 0) {
                this.ctx.moveTo(point.x, point.y);
            } else {
                const cp1x = point.x + (nextPoint.x - prevPoint.x) * 0.2;
                const cp1y = point.y + (nextPoint.y - prevPoint.y) * 0.2;
                this.ctx.bezierCurveTo(
                    prevPoint.x, prevPoint.y,
                    cp1x, cp1y,
                    point.x, point.y
                );
            }
        });
        
        this.ctx.closePath();
        this.ctx.fill();

        requestAnimationFrame(() => this.animate());
    }
}

// 2. Custom Cursor
class CustomCursor {
    constructor() {
        this.cursorCircle = document.querySelector('.cursor-circle');
        this.cursorDot = document.querySelector('.cursor-dot');
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => this.moveCursor(e));
        document.addEventListener('mousedown', () => this.onMouseDown());
        document.addEventListener('mouseup', () => this.onMouseUp());
        
        // Add hover effects for interactive elements
        this.addHoverEffects();
    }

    moveCursor(e) {
        const x = e.clientX;
        const y = e.clientY;
        
        this.cursorCircle.style.transform = `translateX(${x}px) translateY(${y}px) scale(1)`;
        this.cursorDot.style.transform = `translateX(${x}px) translateY(${y}px)`;
    }

    onMouseDown() {
        this.cursorCircle.style.transform += ' scale(0.8)';
        this.cursorDot.style.transform += ' scale(0.8)';
    }

    onMouseUp() {
        this.cursorCircle.style.transform = this.cursorCircle.style.transform.replace(' scale(0.8)', '');
        this.cursorDot.style.transform = this.cursorDot.style.transform.replace(' scale(0.8)', '');
    }

    addHoverEffects() {
        const interactiveElements = document.querySelectorAll('button, a, .magnetic, textarea');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursorCircle.style.transform += ' scale(1.2)';
                this.cursorDot.style.transform += ' scale(1.2)';
            });
            
            el.addEventListener('mouseleave', () => {
                this.cursorCircle.style.transform = this.cursorCircle.style.transform.replace(' scale(1.2)', '');
                this.cursorDot.style.transform = this.cursorDot.style.transform.replace(' scale(1.2)', '');
            });
        });
    }
}

// 3. Scroll Animations
class ScrollAnimations {
    constructor() {
        this.sections = document.querySelectorAll('.main-section');
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.3 });

        this.sections.forEach(section => {
            this.observer.observe(section);
        });
    }
}

// 4. Text Animation
class TextAnimations {
    constructor() {
        this.init();
    }

    init() {
        // Text reveal animation is handled by CSS
        // Additional text animations can be added here
    }
}

// 5. Magnetic Buttons
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('.magnetic');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => this.magneticEffect(e, button));
            button.addEventListener('mouseleave', () => this.resetEffect(button));
        });
    }

    magneticEffect(e, button) {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const deltaX = (x - centerX) / centerX * 10;
        const deltaY = (y - centerY) / centerY * 10;
        
        button.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    }

    resetEffect(button) {
        button.style.transform = 'translate(0, 0)';
    }
}

// 6. Original Quiz Functionality (angepasst)
let webcamActive = false;
let currentQuestion = 1;
const totalQuestions = 6;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize custom components
    new BlobBackground();
    new CustomCursor();
    new ScrollAnimations();
    new TextAnimations();
    new MagneticButtons();

    // Original quiz functionality
    initializeQuiz();
});

function initializeQuiz() {
    const webcam = document.getElementById('webcam');
    
    // Webcam toggle
    document.getElementById('toggleWebcamBtn').addEventListener('click', async () => {
        if (!webcamActive) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                webcam.srcObject = stream;
                webcamActive = true;
                document.getElementById('toggleWebcamBtn').textContent = "📷";
                await faceapi.nets.tinyFaceDetector.loadFromUri('https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/weights');
                detectEmotions();
            } catch (err) {
                alert("Fehler beim Zugriff auf die Webcam: " + err.message);
            }
        } else {
            webcam.srcObject.getTracks().forEach(track => track.stop());
            webcamActive = false;
            document.getElementById('toggleWebcamBtn').textContent = "📹";
        }
    });

    // Quiz navigation
    document.getElementById('startQuizBtn').addEventListener('click', () => {
        document.querySelector('.hero').classList.add('hidden');
        document.getElementById('quizSection').classList.remove('hidden');
        document.getElementById('quizSection').classList.add('active');
    });

    document.getElementById('nextBtn').addEventListener('click', () => {
        if (currentQuestion < totalQuestions) {
            document.querySelector(`.quiz-tab[data-question="${currentQuestion}"]`).classList.remove('active');
            currentQuestion++;
            document.querySelector(`.quiz-tab[data-question="${currentQuestion}"]`).classList.add('active');
            document.getElementById('questionNumber').textContent = currentQuestion;
            document.getElementById('prevBtn').disabled = false;
        } else {
            showResults();
        }
    });

    document.getElementById('prevBtn').addEventListener('click', () => {
        if (currentQuestion > 1) {
            document.querySelector(`.quiz-tab[data-question="${currentQuestion}"]`).classList.remove('active');
            currentQuestion--;
            document.querySelector(`.quiz-tab[data-question="${currentQuestion}"]`).classList.add('active');
            document.getElementById('questionNumber').textContent = currentQuestion;
            if (currentQuestion === 1) document.getElementById('prevBtn').disabled = true;
        }
    });

    // Restart button
    document.getElementById('restartBtn').addEventListener('click', () => {
        document.getElementById('resultsSection').classList.add('hidden');
        document.querySelector('.hero').classList.remove('hidden');
        document.querySelector('.hero').classList.add('active');
        currentQuestion = 1;
        document.getElementById('questionNumber').textContent = currentQuestion;
        if (webcamActive) {
            webcam.srcObject.getTracks().forEach(track => track.stop());
            webcamActive = false;
            document.getElementById('toggleWebcamBtn').textContent = "📹";
        }
    });
}

// Emotion detection (original code)
async function detectEmotions() {
    const webcam = document.getElementById('webcam');
    const detections = await faceapi.detectAllFaces(webcam, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();
    if (detections.length > 0) {
        const emotions = detections[0].expressions;
        const dominantEmotion = Object.entries(emotions).reduce((a, b) => a[1] > b[1] ? a : b)[0];
        document.getElementById(`emotionResult${currentQuestion}`).textContent =
            `Dominante Emotion: ${dominantEmotion} (${Math.round(emotions[dominantEmotion] * 100)}%)`;
    }
    requestAnimationFrame(detectEmotions);
}

function analyzeEmotion(questionNumber) {
    if (!webcamActive) {
        alert("Aktiviere zuerst die Webcam!");
        return;
    }
    currentQuestion = questionNumber;
}

function analyzeVoice(questionNumber) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("Dein Browser unterstützt keine Spracherkennung. Nutze Chrome oder Firefox.");
        return;
    }

    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'de-DE';
    recognition.onstart = () => {
        document.getElementById(`voiceResult${questionNumber}`).textContent = "Höre zu...";
    };
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById(`voiceResult${questionNumber}`).textContent =
            `Erkannte Antwort: "${transcript}" (Stimmung: ${getVoiceMood(transcript)})`;
    };
    recognition.onerror = (event) => {
        document.getElementById(`voiceResult${questionNumber}`).textContent = `Fehler: ${event.error}`;
    };
    recognition.start();
}

function getVoiceMood(transcript) {
    const positiveWords = ["glücklich", "freue", "lustig", "super", "toll", "liebe", "cool", "geil", "happy"];
    const negativeWords = ["traurig", "wütend", "ängstlich", "schlecht", "stressig", "hass", "deprimiert", "sad"];
    const words = transcript.toLowerCase().split(" ");
    let mood = "neutral";
    words.forEach(word => {
        if (positiveWords.includes(word)) mood = "positiv";
        if (negativeWords.includes(word)) mood = "negativ";
    });
    return mood;
}

function showResults() {
    document.getElementById('quizSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.remove('hidden');
    document.getElementById('resultsSection').classList.add('active');
    renderCharts();
}

function renderCharts() {
    const emotionData = {
        labels: ['Freude', 'Traurigkeit', 'Wut', 'Überraschung', 'Neutral'],
        datasets: [{
            label: 'Deine Emotionen (%)',
            data: [40, 10, 5, 15, 30],
            backgroundColor: [
                'rgba(0, 0, 0, 0.7)',
                'rgba(100, 100, 100, 0.7)',
                'rgba(150, 150, 150, 0.7)',
                'rgba(200, 200, 200, 0.7)',
                'rgba(240, 240, 240, 0.7)'
            ],
            borderWidth: 1
        }]
    };

    const voiceData = {
        labels: ['Positiv', 'Negativ', 'Neutral'],
        datasets: [{
            label: 'Stimmungsanalyse',
            data: [50, 20, 30],
            backgroundColor: [
                'rgba(0, 0, 0, 0.8)',
                'rgba(100, 100, 100, 0.8)',
                'rgba(200, 200, 200, 0.8)'
            ],
            borderWidth: 1
        }]
    };

    new Chart(document.getElementById('emotionChart'), {
        type: 'bar',
        data: emotionData,
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } },
            plugins: { legend: { display: false } }
        }
    });

    new Chart(document.getElementById('voiceChart'), {
        type: 'doughnut',
        data: voiceData,
        options: { responsive: true }
    });
}