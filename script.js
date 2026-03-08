// --- 1. Rule & Punishment Logic ---
function showPunishment() {
    const modal = document.getElementById('punish-modal');
    const text = document.querySelector('.telugu-text');
    const emoji = document.querySelector('.hit-emoji');
    
    modal.classList.add('show');
    
    // Retrigger animations
    text.style.animation = 'none';
    emoji.style.animation = 'none';
    setTimeout(() => {
        text.style.animation = '';
        emoji.style.animation = '';
    }, 10);
}

function hidePunishment() {
    document.getElementById('punish-modal').classList.remove('show');
}

function acceptRule() {
    document.getElementById('screen1').classList.remove('active');
    
    // Set up the dark stage
    document.body.style.backgroundColor = 'var(--bg-dark)';
    document.body.style.color = 'var(--text-light)';
    document.getElementById('screen2').classList.add('active');
}

// --- 2. Interactive Stage Logic ---
let stageStep = 0;
function advanceStage() {
    const btn = document.getElementById('stage-btn');
    const sub = document.getElementById('stage-sub');
    
    if (stageStep === 0) {
        // Step 1: Lights On
        document.body.style.backgroundColor = 'var(--bg-cream)';
        document.body.style.color = 'var(--text-dark)';
        sub.innerText = "Much better.";
        btn.innerText = "Add Some Magic ✨";
    } 
    else if (stageStep === 1) {
        // Step 2: Show Sparkles/Flowers
        document.getElementById('decor-1').classList.remove('hidden');
        sub.style.display = 'none';
        btn.innerText = "Decorate 🕊️";
    }
    else if (stageStep === 2) {
        // Step 3: Show Floating Elements
        document.getElementById('decor-2').classList.remove('hidden');
        btn.innerText = "Open The Message 💌";
    }
    else if (stageStep === 3) {
        // Step 4: Move to Letter
        document.getElementById('screen2').classList.remove('active');
        document.getElementById('screen3').classList.add('active');
    }
    stageStep++;
}

// --- 3. Celebrate Emoji Falling Logic ---
const celebrateBtn = document.getElementById('celebrateBtn');
const emojis = ['🌸', '🌺', '🌻', '🌼', '🌷', '🦋', '✨'];

celebrateBtn.addEventListener('click', () => {
    // Drop 40 emojis when clicked
    for (let i = 0; i < 40; i++) {
        setTimeout(createEmoji, i * 40); 
    }
});

function createEmoji() {
    const emojiEl = document.createElement('div');
    emojiEl.classList.add('emoji-drop');
    emojiEl.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    // Random horizontal start position
    emojiEl.style.left = Math.random() * 100 + 'vw';
    
    // Random fall duration
    const duration = Math.random() * 3 + 2;
    emojiEl.style.animationDuration = duration + 's';
    
    // Random size
    const size = Math.random() * 1.5 + 1;
    emojiEl.style.fontSize = size + 'rem';
    
    document.body.appendChild(emojiEl);
    
    // Clean up the DOM after animation finishes
    setTimeout(() => {
        emojiEl.remove();
    }, duration * 1000); 
}