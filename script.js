const chatBox = document.getElementById('chatBox');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const recordButton = document.getElementById('recordButton');

let mediaRecorder;
let audioChunks = [];

// Wysyłanie tekstu
sendButton.addEventListener('click', () => {
    const text = messageInput.value.trim();
    if (text) {
        addMessage(text);
        messageInput.value = '';
    }
});

function addMessage(text) {
    const message = document.createElement('div');
    message.classList.add('message');
    message.textContent = text;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Nagrywanie głosu
recordButton.addEventListener('click', async () => {
    if (!mediaRecorder || mediaRecorder.state === "inactive") {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorder = new MediaRecorder(stream);
            audioChunks = [];

            mediaRecorder.ondataavailable = event => {
                if (event.data.size > 0) {
                    audioChunks.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
                const audioUrl = URL.createObjectURL(audioBlob);
                addVoiceMessage(audioUrl, audioBlob);
            };

            mediaRecorder.start();
            recordButton.textContent = "⏹️";
        } catch (err) {
            alert("Nie można uzyskać dostępu do mikrofonu.");
        }
    } else if (mediaRecorder.state === "recording") {
        mediaRecorder.stop();
        recordButton.textContent = "🎤";
    }
});

function addVoiceMessage(url, blob) {
    const container = document.createElement('div');
    container.classList.add('voice-message');

    const audio = document.createElement('audio');
    audio.controls = true;
    audio.src = url;

    audio.onloadedmetadata = () => {
        const duration = document.createElement('div');
        duration.textContent = `Długość: ${Math.round(audio.duration)}s`;
        container.appendChild(duration);
    };

    container.appendChild(audio);
    chatBox.appendChild(container);
    chatBox.scrollTop = chatBox.scrollHeight;
}