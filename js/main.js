// --- Bioluminescent Particles ---
const bg = document.getElementById('ocean-bg');
for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = Math.random() * 100 + 'vh';
    p.style.animationDelay = Math.random() * 10 + 's';
    p.style.animationDuration = (Math.random() * 5 + 7) + 's';
    bg.appendChild(p);
}

// --- 500 Sorrys Logic ---
const sorryWall = document.getElementById('sorry-wall');
const apologies = [
    "Sorry Jerin", "I'm truly sorry", "I should have done better",
    "Forgive me", "I'm listening now", "You deserve my best", "For Jerin", "My mistake"
];

for (let i = 0; i < 500; i++) {
    const span = document.createElement('span');
    span.className = 'sorry-item text-[10px] md:text-xs text-cyan-50/40';
    span.innerText = apologies[Math.floor(Math.random() * apologies.length)];

    // Subtle wave pattern
    const waveOffset = Math.sin(i * 0.1) * 15;
    span.style.transform = `translateY(${waveOffset}px)`;

    sorryWall.appendChild(span);
}

// --- Music Logic ---
let musicPlaying = false;
const music = document.getElementById('bg-music');
function toggleMusic() {
    if (musicPlaying) {
        music.pause();
        document.getElementById('music-icon').innerText = '🔇';
    } else {
        music.play().catch(e => console.log("User interaction required"));
        document.getElementById('music-icon').innerText = '🎵';
    }
    musicPlaying = !musicPlaying;
}

// --- Room Management ---
function openRoom(roomNumber) {
    const container = document.getElementById('room-container');
    const content = document.getElementById('room-content');
    container.style.display = 'flex';
    content.innerHTML = '';

    switch (roomNumber) {
        case 1: // Ocean
            content.innerHTML = `
                        <h2 class="text-5xl mb-8 playfair text-cyan-200">Ocean Memories</h2>
                        <div class="relative h-64 bg-black/20 rounded-3xl overflow-hidden mb-8 border border-white/10 group">
                             <div class="absolute inset-0 flex items-center justify-center opacity-10 text-9xl animate-pulse">🌊</div>
                             <p class="absolute inset-0 flex items-center justify-center p-8 text-xl font-light italic text-cyan-50">
                                Darkness only hides the depth. It doesn't empty it.
                             </p>
                        </div>
                        <p id="ocean-msg" class="text-2xl font-light text-cyan-100 hidden animate-fade-in">“I promise to listen better when your waves get heavy. You don't have to carry the tide alone.”</p>
                        <button onclick="revealText('ocean-msg', this)" class="mt-8 px-10 py-3 border border-cyan-500/50 text-cyan-400 rounded-full hover:bg-cyan-500/20 transition">Reveal Depth</button>
                    `;
            break;
        case 2: // Boat
            content.innerHTML = `
                        <h2 class="text-5xl mb-8 playfair text-cyan-200">Steadying the Ride</h2>
                        <p class="mb-12 text-gray-400 font-light">The water got rough because I stopped rowing. I'm back now.</p>
                        <div id="boat-container" class="mx-auto flex justify-center items-center py-20">
                            <svg class="boat-svg w-64 h-64 drop-shadow-[0_0_30px_rgba(0,188,212,0.3)]" viewBox="0 0 100 100">
                                <path d="M10,60 L90,60 L80,85 L20,85 Z" fill="#2a5a75" />
                                <rect x="48" y="20" width="4" height="40" fill="#e0f2f1" />
                                <path d="M52,20 L85,42 L52,48 Z" fill="#f9b208" />
                            </svg>
                        </div>
                        <p class="mt-8 italic text-cyan-300 animate-pulse">Hold the screen to steady my heart.</p>
                    `;
            const boat = content.querySelector('.boat-svg');
            let angle = 0;
            const boatLoop = setInterval(() => {
                if (!document.getElementById('boat-container')) clearInterval(boatLoop);
                angle = Math.sin(Date.now() / 800) * 8;
                boat.style.transform = `rotate(${angle}deg)`;
            }, 30);
            break;
        case 3: // Bubbles
            content.innerHTML = `
                        <h2 class="text-5xl mb-8 playfair text-cyan-200">The Bubble Gun</h2>
                        <p class="mb-12 text-gray-400">Our simplest joy. Let's find those feelings again.</p>
                        <div id="bubble-field" class="relative h-96 bg-black/30 rounded-3xl overflow-hidden border border-white/5"></div>
                    `;
            const field = document.getElementById('bubble-field');
            const bubbleMsgs = ["I love you", "You are my peace", "I'm listening", "I missed us", "You are valued", "I am here", "I'm sorry"];
            for (let i = 0; i < 20; i++) {
                const b = document.createElement('div');
                b.className = 'bubble';
                b.style.left = Math.random() * 85 + 5 + '%';
                b.style.top = Math.random() * 85 + 5 + '%';
                const size = 70 + Math.random() * 50;
                b.style.width = size + 'px';
                b.style.height = size + 'px';
                b.style.animationDelay = (Math.random() * 5) + 's';
                b.onclick = function () {
                    this.innerHTML = `<span class="text-xs font-bold text-cyan-100">${bubbleMsgs[i % bubbleMsgs.length]}</span>`;
                    this.style.background = 'rgba(0, 188, 212, 0.4)';
                    this.style.transform = 'scale(1.4)';
                    this.style.boxShadow = '0 0 20px rgba(0,188,212,0.6)';
                };
                field.appendChild(b);
            }
            break;
        case 4: // Time
            content.innerHTML = `
                        <h2 class="text-5xl mb-8 playfair text-cyan-200">A New Infinity</h2>
                        <div class="flex flex-col items-center">
                            <div class="text-[12rem] mb-4 text-cyan-400/20 leading-none">∞</div>
                            <p class="text-xl max-w-lg font-light text-cyan-50">My attention shouldn't have been a luxury. From now on, it is your foundation.</p>
                            <div class="mt-16 text-xs uppercase tracking-[0.4em] text-cyan-500/60 font-bold">Time Recovered • Attention Restored</div>
                        </div>
                    `;
            break;
        case 5: // Final Heart
            content.innerHTML = `
                        <h2 class="text-4xl mb-8 playfair text-pink-200">The Hard Truth</h2>
                        <div class="bg-black/40 p-10 rounded-[2rem] text-left leading-relaxed text-gray-300 mb-12 border border-white/10 backdrop-blur-xl">
                            <p class="mb-6">Jerin, I’ve spent a lot of time thinking about where I went wrong. I realize that emotional support isn’t just being there—it’s actually *being* there. I'm sorry I let the distractions of life make you feel like you were walking alone. </p>
                            <p class="text-white font-medium">I didn't just miss giving you time; I missed seeing the incredible person you are in those moments. I am holding myself accountable. I want to be your safe harbor, not just another wave you have to navigate.</p>
                        </div>
                        <div class="relative py-12">
                            <p class="mb-10 font-light tracking-widest text-cyan-100 uppercase text-sm">A choice for us?</p>
                            <div class="flex flex-col sm:flex-row justify-center items-center gap-6">
                                <button id="no-btn" class="px-8 py-2 border border-white/10 rounded-full text-gray-500 transition-all duration-300" onmouseover="moveNoButton(this)">Not yet</button>
                                <button onclick="confirmForgiveness()" class="forgive-btn px-12 py-4 bg-red-500/80 text-white rounded-full shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:bg-red-500 hover:scale-110 transition-all duration-500 font-bold tracking-widest uppercase text-xs">I forgive you</button>
                            </div>
                        </div>
                    `;
            break;
    }
}

function revealText(id, btn) {
    document.getElementById(id).classList.remove('hidden');
    btn.style.display = 'none';
}

function closeRoom() {
    document.getElementById('room-container').style.display = 'none';
}

function moveNoButton(btn) {
    const x = Math.random() * 260 - 130;
    const y = Math.random() * 260 - 130;
    btn.style.transform = `translate(${x}px, ${y}px)`;
    btn.style.borderColor = 'rgba(239,68,68,0.3)';
    btn.innerText = "Try again?";
}

function confirmForgiveness() {
    const content = document.getElementById('room-content');
    content.innerHTML = `
                <div class="text-8xl mb-12 animate-bounce">🌊❤️🌊</div>
                <h2 class="text-6xl mb-6 playfair text-white">Thank you, Jerin.</h2>
                <p class="text-2xl font-light text-cyan-100 max-w-md mx-auto italic">I won't let you down. Let's build something better, together.</p>
                <button onclick="closeRoom()" class="mt-20 px-8 py-2 border border-white/20 text-white/40 hover:text-white rounded-full transition-all">Close this journey</button>
            `;
}

// --- Intersection Observer for Scroll Animations ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.style.opacity = 1;
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => observer.observe(section));