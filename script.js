// ===== AUDIO MANAGER =====
const AudioManager = (function () {
    const sfxPath = './sfx/';
    const sounds = {};
    let unlocked = false;
    let muted = false;
    const volume = 0.45; // Volume léger

    // Liste des sons à précharger
    const soundFiles = {
        // Windows 3.1
        'win31-startup': 'windows-3.1-startup.mp3',
        'win31-shutdown': 'win3.1-shutdown.mp3',
        // Windows 95
        'win95-startup': 'windows-95-startup.mp3',
        'win95-ding': 'windows-95-ding.mp3',
        'win95-error': 'windows-95-error.mp3',
        'win95-shutdown': 'win95-shutdown.mp3',
        // Windows 98
        'win98-startup': 'windows-98-startup.mp3',
        'win98-error': 'windows-98-error.mp3',
        'win98-shutdown': 'win98-shutdown.mp3',
        // Windows Vista
        'vista-startup': 'windows-vista-startup.mp3',
        'vista-ding': 'windows-vista-ding.mp3',
        'vista-error': 'windows-vista-error.mp3',
        'vista-shutdown': 'windows-vista-shutdown.mp3'
    };

    // Préchargement
    function preload() {
        for (const key in soundFiles) {
            try {
                sounds[key] = new Audio(sfxPath + soundFiles[key]);
                sounds[key].volume = volume;
                sounds[key].preload = 'auto';
            } catch (e) {
                console.warn('AudioManager: Impossible de charger', key, e);
            }
        }
    }

    // Débloque l'audio (premier geste utilisateur)
    function unlock() {
        if (unlocked) return;
        unlocked = true;

        // Jouer un son silencieux pour débloquer l'autoplay sur iOS/Chrome
        for (const key in sounds) {
            const audio = sounds[key];
            audio.volume = 0;
            audio.play().then(() => audio.pause()).catch(() => { });
            audio.volume = volume;
            audio.currentTime = 0;
        }
        console.log('AudioManager: Audio débloqué');
    }

    // Jouer un son par nom
    function play(name) {
        if (muted) return;
        if (!sounds[name]) {
            console.warn('AudioManager: Son inconnu', name);
            return;
        }
        try {
            const audio = sounds[name];
            audio.currentTime = 0;
            audio.play().catch(e => console.warn('AudioManager play error:', e));
        } catch (e) {
            console.warn('AudioManager: Erreur lecture', name, e);
        }
    }

    // Toggle mute
    function toggleMute() {
        muted = !muted;
        return muted;
    }

    function isMuted() {
        return muted;
    }

    // Initialisation au chargement
    preload();

    return { unlock, play, toggleMute, isMuted };
})();

// ===== SCENARIOS =====
const scenarios = {
    vegeta: {
        name: 'Vegeta',
        win11User: '👤 Vegeta',
        characterName: 'Vegeta',
        narratorText: "Freezer s'approche et lance une installation…",
        installTitle: "⚙️ Installation de Windows 3.1",
        installLogo: './image/win3.1_logo.png',
        installMessages: [
            "Préparation de l'installation...",
            "Copie des fichiers système...",
            "Installation de MS-DOS 6.22...",
            "Configuration du Gestionnaire de programmes...",
            "Suppression des fonctionnalités modernes...",
            "Ajout de bugs rétro...",
            "Finalisation de la régression..."
        ],
        desktop: 'win31',
        sounds: {
            startup: 'win31-startup',
            shutdown: 'win31-shutdown'
            // Pas de ding/error pour Win3.1
        },
        dialogues: [
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "Quoi ?! Windows 3.1 ?! J'avais Windows 11 !!!"
            },
            {
                character: 'freezer',
                name: 'Freezer',
                avatar: '👾',
                avatarImg: './image/freezer_evil.png',
                text: "Muhahaha… Ton PC régresse, Prince des Saiyans."
            },
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "Je vais… cliquer. Ça va passer."
            },
            {
                character: 'freezer',
                name: 'Freezer',
                avatar: '👾',
                avatarImg: './image/freezer_evil.png',
                text: "Bonne chance pour trouver 'Paramètres' ici."
            },
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "Où est le menu Démarrer ?! Il n'y a que ce 'Gestionnaire de programmes' !"
            },
            {
                character: 'freezer',
                name: 'Freezer',
                avatar: '👾',
                avatarImg: './image/freezer_evil.png',
                text: "Oh, et j'ai désactivé la souris. Tu devras utiliser le clavier… comme en 1992 !"
            },
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "KAKAROT !! Freezer a fait une régression système !!"
            }
        ],
        errorMessage: '"Tu ne peux pas échapper à ton destin, Prince."'
    },
    goku: {
        name: 'Goku',
        win11User: '👤 Goku',
        characterName: 'Goku',
        narratorText: "Freezer a installé Windows 95 sur l'ordinateur de Goku…",
        installTitle: "⚙️ Installation de Windows 95",
        installLogo: './image/win95_logo.png',
        installMessages: [
            "Détection du matériel...",
            "Analyse de la mémoire...",
            "Copie des fichiers système...",
            "Configuration de MS-DOS 7.0...",
            "Installation des pilotes...",
            "Création du dossier Program Files...",
            "Paramétrage du Bureau..."
        ],
        desktop: 'win95',
        sounds: {
            startup: 'win95-startup',
            ding: 'win95-ding',
            error: 'win95-error',
            shutdown: 'win95-shutdown'
        },
        dialogues: [
            {
                character: 'goku',
                name: 'Goku',
                avatar: '🍥',
                avatarImg: './image/goku_shocked.png',
                text: "Hein !! Windows 95 ?! J'ai Windows 11 !"
            },
            {
                character: 'freezer',
                name: 'Freezer',
                avatar: '👾',
                avatarImg: './image/freezer_evil.png',
                text: "Muhahaha ! Ton PC aussi vieux que tes techniques de combat !"
            },
            {
                character: 'goku',
                name: 'Goku',
                avatar: '🍥',
                avatarImg: './image/goku_shocked.png',
                text: "Mais... où est le bureau moderne ? Il y a juste des icônes bleues !"
            },
            {
                character: 'freezer',
                name: 'Freezer',
                avatar: '👾',
                avatarImg: './image/freezer_evil.png',
                text: "Essaie de cliquer sur 'Démarrer'. Spoiler : ça n'aide pas."
            }
        ],
        errorMessage: '"Tu ne peux pas échapper à ton sort, Son Goku."'
    },
    gohan: {
        name: 'Gohan',
        win11User: '👤 Gohan',
        characterName: 'Gohan',
        narratorText: "Cell s'approche et lance une installation de Windows 98…",
        installTitle: "⚙️ Installation de Windows 98",
        installLogo: './image/win98_logo.png',
        installMessages: [
            "Détection du matériel...",
            "Analyse du registre...",
            "Copie des fichiers système...",
            "Installation des composants Windows...",
            "Configuration du Bureau...",
            "Optimisation pour Pentium II...",
            "Installation d'Internet Explorer 4.0...",
            "Activation de Active Desktop...",
            "Finalisation..."
        ],
        desktop: 'win98',
        sounds: {
            startup: 'win98-startup',
            error: 'win98-error',
            shutdown: 'win98-shutdown'
            // Pas de ding pour Win98
        },
        dialogues: [
            {
                character: 'gohan',
                name: 'Gohan',
                avatar: '📚',
                avatarImg: './image/gohan_shocked.png',
                text: "Hein ?! Windows 98 ?! J'avais Windows 11 !"
            },
            {
                character: 'cell',
                name: 'Cell',
                avatar: '🦗',
                avatarImg: './image/cell_evil.png',
                text: "Parfait… ton PC vient d'atteindre sa forme 'classique'."
            },
            {
                character: 'gohan',
                name: 'Gohan',
                avatar: '📚',
                avatarImg: './image/gohan_shocked.png',
                text: "Où sont mes widgets ?! Et pourquoi tout est… gris ?"
            },
            {
                character: 'cell',
                name: 'Cell',
                avatar: '🦗',
                avatarImg: './image/cell_evil.png',
                text: "Bienvenue dans l'ère du 'Démarrer' carré."
            },
            {
                character: 'gohan',
                name: 'Gohan',
                avatar: '📚',
                avatarImg: './image/gohan_shocked.png',
                text: "Au moins j'ai Internet Explorer... non ?!"
            },
            {
                character: 'cell',
                name: 'Cell',
                avatar: '🦗',
                avatarImg: './image/cell_evil.png',
                text: "Oui ! Version 4.0. Prépare-toi à attendre 5 minutes pour charger Google."
            }
        ],
        errorMessage: '"Tu ne peux pas annuler mon upgrade rétro, Gohan."'
    },

    // ===== EPISODE 4: BUU / VISTA =====
    buuVista: {
        name: 'Goku & Vegeta',
        win11User: '👤 Goku + Vegeta',
        characterName: 'Goku & Vegeta',
        narratorText: "Majin Boo Pur rigole… et lance l'installation de Windows Vista sur les deux PC.",
        installTitle: "⚙️ Installation de Windows Vista",
        installLogo: './image/winvista_logo.png',
        installMessages: [
            "Copie des fichiers…",
            "Expansion des fichiers…",
            "Installation des fonctionnalités…",
            "Configuration des services…",
            "Préparation du Bureau Aero…",
            "Activation du pare-feu…",
            "Création des comptes…",
            "Vérification des performances…",
            "Finalisation…"
        ],
        desktop: 'vista',
        sounds: {
            startup: 'vista-startup',
            ding: 'vista-ding',
            error: 'vista-error',
            shutdown: 'vista-shutdown'
        },
        dialogues: [
            {
                character: 'goku',
                name: 'Goku',
                avatar: '🍥',
                avatarImg: './image/goku_shocked.png',
                text: "Hein ?! Pourquoi c'est… transparent ?!"
            },
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "KAKAROT, qui a mis un Windows VISTA ici ?!"
            },
            {
                character: 'buu',
                name: 'Majin Boo Pur',
                avatar: '🍬',
                avatarImg: './image/majin-boo-pur_evil.png',
                text: "Boo a mis Vista partout. C'est joli, non ?"
            },
            {
                character: 'goku',
                name: 'Goku',
                avatar: '🍥',
                avatarImg: './image/goku_shocked.png',
                text: "J'avais Windows 11 !"
            },
            {
                character: 'vegeta',
                name: 'Vegeta',
                avatar: '👑',
                avatarImg: './image/vegeta_shocked.png',
                text: "Et moi aussi ! Même mon orgueil lag maintenant !"
            },
            {
                character: 'buu',
                name: 'Majin Boo Pur',
                avatar: '🍬',
                avatarImg: './image/majin-boo-pur_evil.png',
                text: "Regarde le bouton rond… bling"
            }
        ],
        errorMessage: '"Annuler ? Boo dit non."'
    }
};

// ===== EPISODE ORDER =====
const episodeOrder = ['vegeta', 'goku', 'gohan', 'buuVista'];

// ===== DOM ELEMENTS =====
const win11Screen = document.getElementById('win11Screen');
const installScreen = document.getElementById('installScreen');
const win31Desktop = document.getElementById('win31Desktop');
const win95Desktop = document.getElementById('win95Desktop');
const win98Desktop = document.getElementById('win98Desktop');
const winVistaDesktop = document.getElementById('winVistaDesktop');

const installTitle = document.getElementById('installTitle');
const installProgressBar = document.getElementById('installProgressBar');
const installPercent = document.getElementById('installPercent');
const installText = document.getElementById('installText');

const errorModal = document.getElementById('errorModal');
const errorMain = document.getElementById('errorMain');
const errorSub = document.getElementById('errorSub');
const errorOkBtn = document.getElementById('errorOkBtn');

const cancelBtn = document.getElementById('cancelBtn');
const narrator = document.getElementById('narrator');

const dialogueWindow = document.getElementById('dialogueWindow');
const dialogueText = document.getElementById('dialogueText');
const charAvatar = document.getElementById('charAvatar');
const charName = document.getElementById('charName');
const dialogueProgress = document.getElementById('dialogueProgress');

const restartBtn = document.getElementById('restartBtn');
const nextEpisodeBtn = document.getElementById('nextEpisodeBtn');
const soundToggleBtn = document.getElementById('soundToggleBtn');

const win11User = document.getElementById('win11User');
const characterName = document.getElementById('characterName');

// Episode buttons
const episodeVegeta = document.getElementById('episodeVegeta');
const episodeGoku = document.getElementById('episodeGoku');
const episodeGohan = document.getElementById('episodeGohan');
const episodeBuuVista = document.getElementById('episodeBuuVista');

// Win95 start / clock
const win95StartBtn = document.getElementById('win95StartBtn');
const win95StartMenu = document.getElementById('win95StartMenu');
const win95Clock = document.getElementById('win95Clock');

// Win98 start / clock
const win98StartBtn = document.getElementById('win98StartBtn');
const win98StartMenu = document.getElementById('win98StartMenu');
const win98Clock = document.getElementById('win98Clock');

// Vista start / clock
const winVistaStartBtn = document.getElementById('winVistaStartBtn');
const winVistaStartMenu = document.getElementById('winVistaStartMenu');
const winVistaClock = document.getElementById('winVistaClock');

// UAC
const uacModal = document.getElementById('uacModal');
const uacAllowBtn = document.getElementById('uacAllowBtn');
const uacDenyBtn = document.getElementById('uacDenyBtn');

// ===== STATE =====
let currentScenario = 'vegeta';
let currentDialogue = 0;
let isPlaying = false;
let typingTimeout = null;
let installCancelled = false;
let clockInterval = null;
let installRunId = 0; // increments each time install starts (prevents stale awaits)

// UAC flow control
let uacResolver = null;

// ===== UTILITIES =====
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== TYPING EFFECT =====
function typeText(text, element, speed = 40) {
    return new Promise((resolve) => {
        element.textContent = '';
        let i = 0;

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                typingTimeout = setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        type();
    });
}

// ===== UPDATE CLOCK =====
function updateClock() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const timeStr = `${hours}:${minutes}`;
    if (win95Clock) win95Clock.textContent = timeStr;
    if (win98Clock) win98Clock.textContent = timeStr;
    if (winVistaClock) winVistaClock.textContent = timeStr;
}

// ===== RESET ALL SCREENS =====
function resetScreens() {
    win11Screen.classList.remove('active');
    installScreen.classList.remove('active');
    win31Desktop.classList.remove('active');
    win95Desktop.classList.remove('active');
    win98Desktop.classList.remove('active');
    if (winVistaDesktop) winVistaDesktop.classList.remove('active');

    errorModal.classList.remove('active');
    if (uacModal) uacModal.classList.remove('active');

    dialogueWindow.classList.remove('visible');
    narrator.classList.remove('visible');

    if (win95StartMenu) win95StartMenu.classList.remove('active');
    if (win98StartMenu) win98StartMenu.classList.remove('active');
    if (winVistaStartMenu) winVistaStartMenu.classList.remove('active');

    restartBtn.disabled = true;
    nextEpisodeBtn.style.display = 'none';

    installCancelled = false;

    installProgressBar.style.width = '0%';
    installPercent.textContent = '0%';
    installText.textContent = "Préparation de l'installation...";

    // Cancel any pending UAC promise
    uacResolver = null;

    // Clear clock interval
    if (clockInterval) {
        clearInterval(clockInterval);
        clockInterval = null;
    }
}

// ===== SET EPISODE =====
function setEpisode(key) {
    // Débloquer l'audio au premier clic
    AudioManager.unlock();

    // Stop current playback
    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }

    isPlaying = false;
    currentDialogue = 0;
    installCancelled = false;

    // Set new scenario
    currentScenario = key;

    // Update UI
    const scenario = scenarios[currentScenario];
    characterName.textContent = scenario.characterName || scenario.name;
    win11User.textContent = scenario.win11User;

    // Update episode buttons
    episodeVegeta.classList.toggle('active', currentScenario === 'vegeta');
    episodeGoku.classList.toggle('active', currentScenario === 'goku');
    episodeGohan.classList.toggle('active', currentScenario === 'gohan');
    if (episodeBuuVista) episodeBuuVista.classList.toggle('active', currentScenario === 'buuVista');

    // Start new timeline
    playTimeline();
}

// ===== NEXT EPISODE =====
function nextEpisode() {
    const currentIndex = episodeOrder.indexOf(currentScenario);
    const nextIndex = (currentIndex + 1) % episodeOrder.length;
    setEpisode(episodeOrder[nextIndex]);
}

// ===== SHOW WINDOWS 11 =====
async function showWin11() {
    resetScreens();
    win11Screen.classList.add('active');

    // Update user name
    const scenario = scenarios[currentScenario];
    win11User.textContent = scenario.win11User;

    await sleep(3000);
}

// ===== SHOW NARRATOR =====
async function showNarrator() {
    const scenario = scenarios[currentScenario];
    narrator.textContent = scenario.narratorText;
    narrator.classList.add('visible');
    await sleep(2500);
    narrator.classList.remove('visible');
    await sleep(500);
}

// ===== UAC (Vista) =====
function showUac() {
    if (!uacModal) return Promise.resolve(true);

    uacModal.classList.add('active');
    return new Promise((resolve) => {
        uacResolver = resolve;
    });
}

function closeUac() {
    if (!uacModal) return;
    uacModal.classList.remove('active');
}

// ===== INSTALLATION ANIMATION =====
async function playInstallAnimation() {
    const runId = ++installRunId;

    win11Screen.classList.remove('active');
    installScreen.classList.add('active');

    const scenario = scenarios[currentScenario];
    installTitle.textContent = scenario.installTitle;
    installText.textContent = scenario.installMessages[0];

    // Afficher le logo Windows dans l'icône
    const installIcon = document.querySelector('.install-icon');
    if (installIcon && scenario.installLogo) {
        installIcon.innerHTML = `<img src="${scenario.installLogo}" alt="Windows Logo" class="install-logo-img" onerror="this.outerHTML='💾';">`;
    } else if (installIcon) {
        installIcon.innerHTML = '💾';
    }

    const installMessages = scenario.installMessages;
    let progress = 0;

    for (let i = 0; i < installMessages.length; i++) {
        if (installCancelled || runId !== installRunId) return;

        installText.textContent = installMessages[i];

        const targetProgress = ((i + 1) / installMessages.length) * 100;

        while (progress < targetProgress) {
            if (installCancelled || runId !== installRunId) return;

            progress += Math.random() * 3 + 1;
            if (progress > targetProgress) progress = targetProgress;

            installProgressBar.style.width = progress + '%';
            installPercent.textContent = Math.floor(progress) + '%';

            // Trigger UAC near the end for Vista, once
            if (scenario.desktop === 'vista' && progress >= 88 && uacModal && !uacModal.classList.contains('active') && uacResolver === null) {
                // Pause on UAC
                const allowed = await showUac();
                if (runId !== installRunId) return;

                closeUac();

                if (!allowed) {
                    // Refused => show error and stop
                    installCancelled = true;
                    // Jouer son d'erreur
                    if (scenario.sounds && scenario.sounds.error) {
                        AudioManager.play(scenario.sounds.error);
                    }
                    if (errorMain) errorMain.textContent = 'Accès refusé par Majin Boo.';
                    errorSub.textContent = scenario.errorMessage;
                    errorModal.classList.add('active');
                    return;
                }

                // Continue
                uacResolver = null;
            }

            await sleep(80);
        }

        await sleep(400);
    }

    if (installCancelled || runId !== installRunId) return;

    // Installation terminée - jouer son ding si dispo
    const scenario2 = scenarios[currentScenario];
    if (scenario2.sounds && scenario2.sounds.ding) {
        AudioManager.play(scenario2.sounds.ding);
    }

    installText.textContent = "Installation terminée !";
    await sleep(1000);
}

// ===== SHOW DESKTOP =====
async function showDesktop() {
    installScreen.classList.remove('active');

    const scenario = scenarios[currentScenario];

    // Jouer le son startup
    if (scenario.sounds && scenario.sounds.startup) {
        AudioManager.play(scenario.sounds.startup);
    }

    if (scenario.desktop === 'win31') {
        win31Desktop.classList.add('active');
    } else if (scenario.desktop === 'win95') {
        win95Desktop.classList.add('active');
        updateClock();
        clockInterval = setInterval(updateClock, 1000);
    } else if (scenario.desktop === 'win98') {
        win98Desktop.classList.add('active');
        updateClock();
        clockInterval = setInterval(updateClock, 1000);
    } else if (scenario.desktop === 'vista') {
        if (winVistaDesktop) winVistaDesktop.classList.add('active');
        updateClock();
        clockInterval = setInterval(updateClock, 1000);
    }

    await sleep(1000);
}

// ===== PLAY DIALOGUES =====
async function playDialogues() {
    if (isPlaying) return;
    isPlaying = true;
    currentDialogue = 0;

    dialogueWindow.classList.add('visible');

    const scenario = scenarios[currentScenario];

    // Create progress dots
    dialogueProgress.innerHTML = '';
    scenario.dialogues.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'progress-dot';
        if (index === 0) dot.classList.add('active');
        dialogueProgress.appendChild(dot);
    });

    for (let i = 0; i < scenario.dialogues.length; i++) {
        currentDialogue = i;
        const dialogue = scenario.dialogues[i];

        // Update progress dots
        document.querySelectorAll('.progress-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === i);
        });

        // Update character
        // Si image disponible, l'afficher, sinon emoji
        if (dialogue.avatarImg) {
            charAvatar.innerHTML = `<img src="${dialogue.avatarImg}" alt="${dialogue.name}" class="avatar-img" onerror="this.outerHTML='${dialogue.avatar}';">`;
        } else {
            charAvatar.innerHTML = dialogue.avatar;
        }
        charAvatar.className = 'character-avatar ' + dialogue.character;
        charName.textContent = dialogue.name;
        charName.className = 'character-name ' + dialogue.character;

        // Clear text
        dialogueText.textContent = '';

        await sleep(300);

        // Type dialogue
        await typeText(dialogue.text, dialogueText);

        await sleep(1500);
    }

    isPlaying = false;

    // Show controls
    restartBtn.disabled = false;
    nextEpisodeBtn.style.display = 'flex';
}

// ===== CANCEL INSTALLATION =====
function cancelInstall() {
    installCancelled = true;
    const scenario = scenarios[currentScenario];

    // Jouer son d'erreur
    if (scenario.sounds && scenario.sounds.error) {
        AudioManager.play(scenario.sounds.error);
    }

    // Main line stays retro, but adapts per villain
    if (errorMain) {
        if (currentScenario === 'gohan') errorMain.textContent = 'Accès refusé par Cell.';
        else if (currentScenario === 'buuVista') errorMain.textContent = 'Accès refusé par Majin Boo.';
        else errorMain.textContent = 'Accès refusé par Freezer.';
    }

    errorSub.textContent = scenario.errorMessage;
    errorModal.classList.add('active');
}

// ===== CLOSE ERROR MODAL =====
function closeErrorModal() {
    errorModal.classList.remove('active');
    installCancelled = false;

    // Resume installation from scratch (same behavior as before)
    playInstallAnimation().then(() => {
        if (!installCancelled) {
            showDesktop().then(() => {
                playDialogues();
            });
        }
    });
}

// ===== MAIN TIMELINE =====
async function playTimeline() {
    resetScreens();

    // Step 1: Win11 boot
    await showWin11();

    // Step 2: Narrator
    await showNarrator();

    // Step 3: Installation
    await playInstallAnimation();

    if (installCancelled) return;

    // Step 4: Desktop
    await showDesktop();

    // Step 5: Dialogues
    await playDialogues();
}

// ===== RESTART =====
function restart() {
    // Débloquer l'audio
    AudioManager.unlock();

    // Jouer le son shutdown de l'OS courant
    const scenario = scenarios[currentScenario];
    if (scenario.sounds && scenario.sounds.shutdown) {
        AudioManager.play(scenario.sounds.shutdown);
    }

    if (typingTimeout) {
        clearTimeout(typingTimeout);
    }
    isPlaying = false;
    currentDialogue = 0;
    installCancelled = false;

    // invalidate any in-flight install
    installRunId++;

    // Petit délai pour laisser le son shutdown jouer un peu
    setTimeout(() => {
        playTimeline();
    }, 800);
}

// ===== UPDATE SOUND BUTTON =====
function updateSoundBtn() {
    if (!soundToggleBtn) return;
    if (AudioManager.isMuted()) {
        soundToggleBtn.textContent = '🔇 Son: OFF';
        soundToggleBtn.classList.add('muted');
    } else {
        soundToggleBtn.textContent = '🔈 Son: ON';
        soundToggleBtn.classList.remove('muted');
    }
}

// ===== EVENT LISTENERS =====
restartBtn.addEventListener('click', restart);
nextEpisodeBtn.addEventListener('click', nextEpisode);

cancelBtn.addEventListener('click', cancelInstall);
errorOkBtn.addEventListener('click', closeErrorModal);

// Sound toggle
if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
        AudioManager.unlock();
        AudioManager.toggleMute();
        updateSoundBtn();
    });
}

// UAC buttons
if (uacAllowBtn) {
    uacAllowBtn.addEventListener('click', () => {
        if (typeof uacResolver === 'function') {
            const resolve = uacResolver;
            uacResolver = null;
            resolve(true);
        }
    });
}

if (uacDenyBtn) {
    uacDenyBtn.addEventListener('click', () => {
        if (typeof uacResolver === 'function') {
            const resolve = uacResolver;
            uacResolver = null;
            resolve(false);
        }
    });
}

// Episode buttons (direct binding via dataset)
document.querySelectorAll('.episode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const key = btn.dataset.episode;
        if (key && scenarios[key]) {
            setEpisode(key);
        }
    });
});

// Win95 Start Menu Toggle
if (win95StartBtn) {
    win95StartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        win95StartMenu.classList.toggle('active');
        if (win98StartMenu) win98StartMenu.classList.remove('active');
        if (winVistaStartMenu) winVistaStartMenu.classList.remove('active');
    });
}

// Win98 Start Menu Toggle
if (win98StartBtn) {
    win98StartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        win98StartMenu.classList.toggle('active');
        if (win95StartMenu) win95StartMenu.classList.remove('active');
        if (winVistaStartMenu) winVistaStartMenu.classList.remove('active');
    });
}

// Vista Start Menu Toggle
if (winVistaStartBtn) {
    winVistaStartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (winVistaStartMenu) winVistaStartMenu.classList.toggle('active');
        if (win95StartMenu) win95StartMenu.classList.remove('active');
        if (win98StartMenu) win98StartMenu.classList.remove('active');
    });
}

// Close start menus when clicking elsewhere
document.addEventListener('click', (e) => {
    if (win95StartMenu && !win95StartMenu.contains(e.target) && e.target !== win95StartBtn) {
        win95StartMenu.classList.remove('active');
    }
    if (win98StartMenu && !win98StartMenu.contains(e.target) && e.target !== win98StartBtn) {
        win98StartMenu.classList.remove('active');
    }
    if (winVistaStartMenu && !winVistaStartMenu.contains(e.target) && e.target !== winVistaStartBtn) {
        winVistaStartMenu.classList.remove('active');
    }
});

// ===== START ON LOAD =====
window.addEventListener('load', () => {
    updateSoundBtn();
    setTimeout(() => {
        // Ensure header reflects default scenario
        setEpisode(currentScenario);
    }, 500);
});
