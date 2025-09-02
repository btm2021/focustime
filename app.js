// Matrix Focus Timer - Cyberpunk Edition
class MatrixFocusTimer {
    constructor() {
        this.timer = null;
        this.startTime = null;
        this.duration = 0;
        this.remaining = 0;
        this.isRunning = false;
        this.isPaused = false;
        this.isFocusMode = false;
        this.matrixMode = true;

        // Life countdown settings
        this.birthDate = new Date('1991-04-13');
        this.targetAge = 80;
        this.lifeTimer = null;

        // Motivational quotes
        this.quoteTimer = null;
        this.currentQuoteIndex = 0;

        // YouTube Music Player
        this.youtubePlayer = null;
        this.isYouTubeReady = false;
        this.currentVideoId = null;

        // DOM elements
        this.elements = {
            timerDisplay: document.getElementById('timerDisplay'),
            startPauseBtn: document.getElementById('startPauseBtn'),
            resetBtn: document.getElementById('resetBtn'),
            customMinutes: document.getElementById('customMinutes'),
            customSeconds: document.getElementById('customSeconds'),
            setCustomTime: document.getElementById('setCustomTime'),
            focusModeToggle: document.getElementById('focusModeToggle'),
            matrixModeToggle: document.getElementById('matrixModeToggle'),
            statusText: document.getElementById('statusText'),
            controlFooter: document.getElementById('controlFooter'),
            presetControls: document.getElementById('presetControls'),
            customTimeControls: document.getElementById('customTimeControls'),
            lifeDisplay: document.getElementById('lifeDisplay'),
            lifePercentage: document.getElementById('lifePercentage'),
            daysLived: document.getElementById('daysLived'),
            quoteText: document.getElementById('quoteText'),
            quoteAuthor: document.getElementById('quoteAuthor'),
            musicSelect: document.getElementById('musicSelect')
        };

        this.init();
    }

    init() {
        this.loadSettings();
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.updateDisplay();
        this.initParticles();

        // Khôi phục timer nếu đang chạy
        this.restoreTimer();

        // Initialize life countdown
        this.initLifeCountdown();

        // Initialize motivational quotes
        this.initMotivationalQuotes();

        // Initialize YouTube player when API is ready
        if (typeof YT !== 'undefined' && YT.loaded) {
            this.initYouTubePlayer();
        }

        // Matrix startup effect
        this.matrixStartup();
    }

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: {
                        value: 100,
                        density: {
                            enable: true,
                            value_area: 800
                        }
                    },
                    color: {
                        value: '#00ff41'
                    },
                    shape: {
                        type: 'circle',
                        stroke: {
                            width: 0,
                            color: '#000000'
                        }
                    },
                    opacity: {
                        value: 0.3,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 1,
                            opacity_min: 0.1,
                            sync: false
                        }
                    },
                    size: {
                        value: 2,
                        random: true,
                        anim: {
                            enable: true,
                            speed: 2,
                            size_min: 0.1,
                            sync: false
                        }
                    },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: '#00ff41',
                        opacity: 0.2,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: 'none',
                        random: false,
                        straight: false,
                        out_mode: 'out',
                        bounce: false,
                        attract: {
                            enable: false,
                            rotateX: 600,
                            rotateY: 1200
                        }
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: {
                            enable: true,
                            mode: 'repulse'
                        },
                        onclick: {
                            enable: true,
                            mode: 'push'
                        },
                        resize: true
                    },
                    modes: {
                        grab: {
                            distance: 400,
                            line_linked: {
                                opacity: 1
                            }
                        },
                        bubble: {
                            distance: 400,
                            size: 40,
                            duration: 2,
                            opacity: 8,
                            speed: 3
                        },
                        repulse: {
                            distance: 200,
                            duration: 0.4
                        },
                        push: {
                            particles_nb: 4
                        },
                        remove: {
                            particles_nb: 2
                        }
                    }
                },
                retina_detect: true
            });
        }
    }

    initLifeCountdown() {
        // Start life countdown timer
        this.updateLifeCountdown();
        this.lifeTimer = setInterval(() => {
            this.updateLifeCountdown();
        }, 1000); // Update every second
    }

    updateLifeCountdown() {
        const now = new Date();
        const birthTime = this.birthDate.getTime();
        const currentTime = now.getTime();
        const targetDeathTime = new Date(this.birthDate.getFullYear() + this.targetAge, this.birthDate.getMonth(), this.birthDate.getDate()).getTime();

        // Calculate time lived and remaining
        const timeLived = currentTime - birthTime;
        const timeRemaining = targetDeathTime - currentTime;
        const totalLifeTime = targetDeathTime - birthTime;

        // Calculate days
        const daysLived = Math.floor(timeLived / (1000 * 60 * 60 * 24));
        const daysRemaining = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));

        // Calculate percentage
        const lifePercentage = ((timeLived / totalLifeTime) * 100).toFixed(2);

        if (timeRemaining > 0) {
            // Format remaining time
            const years = Math.floor(daysRemaining / 365);
            const months = Math.floor((daysRemaining % 365) / 30);
            const days = daysRemaining % 30;
            const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

            // Update display
            if (this.elements.lifeDisplay) {
                this.elements.lifeDisplay.textContent = `${years}Y ${months}M ${days}D ${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }

            if (this.elements.lifePercentage) {
                this.elements.lifePercentage.textContent = `${lifePercentage}%`;
            }

            if (this.elements.daysLived) {
                this.elements.daysLived.textContent = daysLived.toLocaleString();
            }

            // Change color based on percentage
            if (this.elements.lifeDisplay) {
                if (parseFloat(lifePercentage) > 75) {
                    this.elements.lifeDisplay.style.color = '#ff4141';
                    this.elements.lifeDisplay.style.textShadow = '0 0 15px #ff4141';
                } else if (parseFloat(lifePercentage) > 50) {
                    this.elements.lifeDisplay.style.color = '#ffaa00';
                    this.elements.lifeDisplay.style.textShadow = '0 0 15px #ffaa00';
                } else {
                    this.elements.lifeDisplay.style.color = '#00ff41';
                    this.elements.lifeDisplay.style.textShadow = '0 0 15px #00ff41';
                }
            }
        } else {
            // Time's up
            if (this.elements.lifeDisplay) {
                this.elements.lifeDisplay.textContent = 'TIME EXPIRED';
                this.elements.lifeDisplay.style.color = '#ff4141';
                this.elements.lifeDisplay.style.animation = 'matrixFlicker 0.5s ease-in-out infinite';
            }
        }
    }

    initMotivationalQuotes() {
        // Initialize quotes array
        this.quotes = [
            { text: "Không đau đớn, không thành công.", author: "Tục ngữ" },
            { text: "Kỷ luật là cây cầu nối giữa mục tiêu và thành tựu.", author: "Jim Rohn" },
            { text: "Thành công chỉ đến khi bạn làm việc hết mình và không ngừng cố gắng.", author: "Khuyết danh" },
            { text: "Thất bại không phải là dấu chấm hết, mà là bước đệm cho thành công.", author: "Khuyết danh" },
            { text: "Đừng đợi cơ hội, hãy tạo ra cơ hội.", author: "Khuyết danh" },
            { text: "Kiên trì là vũ khí mạnh nhất của người chiến thắng.", author: "Khuyết danh" },
            { text: "Hãy bắt đầu từ những việc nhỏ, vì mọi thành công lớn đều bắt đầu từ đó.", author: "Khuyết danh" },
            { text: "Thành công không dành cho người lười biếng.", author: "Khuyết danh" },
            { text: "Đừng so sánh mình với ai, hãy so sánh với chính mình của ngày hôm qua.", author: "Khuyết danh" },
            { text: "Chỉ cần đi đúng hướng, chậm cũng không sao.", author: "Khuyết danh" },
            { text: "Đằng sau thành công là vô số lần nỗ lực trong im lặng.", author: "Khuyết danh" },
            { text: "Bạn càng chăm chỉ bao nhiêu, may mắn sẽ càng mỉm cười bấy nhiêu.", author: "Khuyết danh" },
            { text: "Người kiên trì chinh phục được cả những ngọn núi cao.", author: "Khuyết danh" },
            { text: "Làm việc chăm chỉ đánh bại tài năng khi tài năng không chăm chỉ.", author: "Khuyết danh" },
            { text: "Thành công không đến từ cảm hứng, mà từ kỷ luật hằng ngày.", author: "Khuyết danh" },
            { text: "Hãy làm việc khi người khác ngủ, học khi người khác chơi, và bạn sẽ đạt được điều mà họ mơ ước.", author: "Khuyết danh" },
            { text: "Sự khác biệt giữa người thành công và người thất bại là ở sự kiên trì.", author: "Khuyết danh" },
            { text: "Hãy tập trung vào tiến bộ, không phải sự hoàn hảo.", author: "Khuyết danh" },
            { text: "Đừng sợ thất bại, hãy sợ việc không dám thử.", author: "Khuyết danh" },
            { text: "Thành công là kết quả của việc làm những điều nhỏ bé một cách nhất quán.", author: "Khuyết danh" },
            { text: "Hãy tin tưởng vào bản thân, vì không ai làm thay bạn được.", author: "Khuyết danh" },
            { text: "Khi bạn muốn bỏ cuộc, hãy nhớ lý do vì sao bạn bắt đầu.", author: "Khuyết danh" },
            { text: "Người bận rộn chưa chắc hiệu quả, người tập trung mới là người thành công.", author: "Khuyết danh" },
            { text: "Một giờ tập trung còn giá trị hơn cả ngày lãng phí.", author: "Khuyết danh" },
            { text: "Công việc khó khăn nhất là bắt đầu, và phần thưởng lớn nhất là khi bạn không bỏ cuộc.", author: "Khuyết danh" },
            { text: "Thành công không dành cho người nóng vội, mà cho người kiên nhẫn.", author: "Khuyết danh" },
            { text: "Hãy làm việc chăm chỉ cho đến khi chính bạn trở thành nguồn cảm hứng.", author: "Khuyết danh" },
            { text: "Sự tập trung là chìa khóa mở ra cánh cửa thành công.", author: "Khuyết danh" },
            { text: "Bạn sẽ gặt hái vào ngày mai từ hạt giống bạn gieo hôm nay.", author: "Khuyết danh" },
            { text: "Hãy để công việc của bạn lên tiếng thay vì lời nói.", author: "Khuyết danh" }
        ];

        // Start with first quote
        this.updateQuote();

        // Update quote every 25 seconds
        this.quoteTimer = setInterval(() => {
            this.updateQuote();
        }, 25000);
    }

    updateQuote() {
        const quote = this.quotes[this.currentQuoteIndex % this.quotes.length];
        this.displayQuote(quote.text, quote.author);
        this.currentQuoteIndex++;
    }

    displayQuote(text, author) {
        if (this.elements.quoteText && this.elements.quoteAuthor) {
            // Add glitch effect before changing
            this.elements.quoteText.style.animation = 'matrixFlicker 0.3s ease-in-out';

            setTimeout(() => {
                this.elements.quoteText.textContent = `"${text}"`;
                this.elements.quoteAuthor.textContent = `- ${author}`;
                this.elements.quoteText.style.animation = '';
            }, 300);
        }
    }

    matrixStartup() {
        // Matrix-style startup animation with glitch
        const display = this.elements.timerDisplay;
        const glitchText = display.querySelector('.glitch-text');
        const glitchLayers = display.querySelectorAll('.glitch-layer');
        const originalText = '00:00:00';

        // Add intense glitch during startup
        display.classList.add('glitch-intense');

        // Glitch effect
        let glitchCount = 0;
        const glitchInterval = setInterval(() => {
            const chars = '0123456789:';
            let randomText = '';
            for (let i = 0; i < originalText.length; i++) {
                randomText += chars[Math.floor(Math.random() * chars.length)];
            }

            if (glitchText) glitchText.textContent = randomText;
            glitchLayers.forEach(layer => {
                layer.textContent = randomText;
                layer.setAttribute('data-text', randomText);
            });

            glitchCount++;
            if (glitchCount > 15) {
                clearInterval(glitchInterval);

                // Restore original text
                if (glitchText) glitchText.textContent = originalText;
                glitchLayers.forEach(layer => {
                    layer.textContent = originalText;
                    layer.setAttribute('data-text', originalText);
                });

                // Remove intense glitch
                display.classList.remove('glitch-intense');
                this.updateStatus('SYSTEM READY');
            }
        }, 80);
    }

    setupEventListeners() {
        // Timer controls
        this.elements.startPauseBtn.addEventListener('click', () => this.toggleTimer());
        this.elements.resetBtn.addEventListener('click', () => this.resetTimer());

        // Preset buttons (updated selector for footer buttons)
        document.querySelectorAll('.footer-preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const minutes = parseInt(e.target.dataset.minutes);
                this.setTimer(minutes * 60 * 1000);
                this.addMatrixEffect(e.target);
            });
        });

        // Custom time
        this.elements.setCustomTime.addEventListener('click', () => this.setCustomTime());

        // Settings
        this.elements.focusModeToggle.addEventListener('click', () => this.toggleFocusMode());
        this.elements.matrixModeToggle.addEventListener('click', () => this.toggleMatrixMode());

        // Music controls
        this.elements.musicSelect.addEventListener('change', (e) => this.selectMusic(e.target.value));

        // Page visibility change
        document.addEventListener('visibilitychange', () => this.handleVisibilityChange());

        // Matrix effects on hover (updated selectors)
        document.querySelectorAll('.footer-control-btn, .footer-preset-btn').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => this.addHoverEffect(e.target));
        });
    }

    addMatrixEffect(element) {
        element.style.animation = 'matrixPulse 0.3s ease-in-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 300);
    }

    addHoverEffect(element) {
        // Add subtle matrix glow effect
        element.style.boxShadow = '0 0 30px rgba(0, 255, 65, 0.5), inset 0 0 20px rgba(0, 255, 65, 0.1)';
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ignore if typing in input
            if (e.target.tagName === 'INPUT') return;

            switch (e.code) {
                case 'Space':
                    e.preventDefault();
                    this.toggleTimer();
                    break;
                case 'KeyR':
                    e.preventDefault();
                    this.resetTimer();
                    break;
                case 'Digit1':
                    this.setTimer(15 * 60 * 1000);
                    break;
                case 'Digit2':
                    this.setTimer(45 * 60 * 1000);
                    break;
                case 'Digit3':
                    this.setTimer(120 * 60 * 1000);
                    break;
                case 'KeyF':
                    e.preventDefault();
                    this.toggleFocusMode();
                    break;
            }
        });
    }

    setTimer(milliseconds) {
        this.duration = milliseconds;
        this.remaining = milliseconds;
        this.isRunning = false;
        this.isPaused = false;
        this.updateDisplay();
        this.updateButton();
        this.saveSetting('lastDuration', milliseconds);
    }

    setCustomTime() {
        const minutes = parseInt(this.elements.customMinutes.value) || 0;
        const seconds = parseInt(this.elements.customSeconds.value) || 0;

        if (minutes === 0 && seconds === 0) {
            alert('Vui lòng nhập thời gian hợp lệ!');
            return;
        }

        const totalMs = (minutes * 60 + seconds) * 1000;
        this.setTimer(totalMs);
        this.saveSetting('customMinutes', minutes);
        this.saveSetting('customSeconds', seconds);
    }

    toggleTimer() {
        if (this.remaining <= 0) {
            alert('Vui lòng đặt thời gian trước!');
            return;
        }

        if (this.isRunning) {
            this.pauseTimer();
        } else {
            this.startTimer();
        }
    }

    startTimer() {
        this.isRunning = true;
        this.isPaused = false;
        this.startTime = Date.now() - (this.duration - this.remaining);

        this.timer = setInterval(() => {
            this.updateTimer();
        }, 200);

        this.updateButton();
        this.saveTimerState();

        // Auto play music when timer starts
        if (this.currentVideoId) {
            this.playMusic();
        }
    }

    pauseTimer() {
        this.isRunning = false;
        this.isPaused = true;
        clearInterval(this.timer);
        this.updateButton();
        this.saveTimerState();

        // Pause music when timer pauses
        if (this.currentVideoId) {
            this.pauseMusic();
        }
    }

    resetTimer() {
        this.isRunning = false;
        this.isPaused = false;
        clearInterval(this.timer);
        this.remaining = this.duration;
        this.updateDisplay();
        this.updateButton();
        this.clearTimerState();
        document.title = 'Focus Timer - Đồng hồ kiên nhẫn';

        // Stop music when timer resets
        if (this.currentVideoId) {
            this.stopMusic();
        }
    }

    updateTimer() {
        const now = Date.now();
        this.remaining = Math.max(0, this.duration - (now - this.startTime));

        if (this.remaining <= 0) {
            this.timerComplete();
        } else {
            this.updateDisplay();
            this.updateTitle();
            this.saveTimerState();
        }
    }

    timerComplete() {
        this.isRunning = false;
        clearInterval(this.timer);
        this.remaining = 0;
        this.updateDisplay();
        this.updateButton();
        this.clearTimerState();

        // Matrix completion effects
        this.matrixComplete();
        this.showNotification();
        this.flashTitle();

        // Rung nếu hỗ trợ
        if ('vibrate' in navigator) {
            navigator.vibrate([500, 200, 500, 200, 500]);
        }
    }

    matrixComplete() {
        // Matrix-style completion animation with intense glitch
        const display = this.elements.timerDisplay;
        const glitchText = display.querySelector('.glitch-text');

        // Add intense glitch and flicker
        display.classList.add('glitch-intense');
        display.style.animation = 'matrixFlicker 0.2s ease-in-out infinite';

        // Change color to completion green
        display.style.color = '#39ff14';
        display.style.textShadow = '0 0 30px #39ff14, 0 0 60px #39ff14';

        // Update status with matrix effect
        this.updateStatus('MISSION COMPLETE');

        // Glitch the completion text
        let completeGlitch = 0;
        const completeInterval = setInterval(() => {
            const completionTexts = ['00:00:00', 'COMPLETE', 'SUCCESS', 'DONE', '00:00:00'];
            const randomText = completionTexts[Math.floor(Math.random() * completionTexts.length)];

            if (glitchText) glitchText.textContent = randomText;

            completeGlitch++;
            if (completeGlitch > 20) {
                clearInterval(completeInterval);
                if (glitchText) glitchText.textContent = '00:00:00';
            }
        }, 150);

        // Reset after 3 seconds
        setTimeout(() => {
            display.classList.remove('glitch-intense');
            display.style.animation = '';
            display.style.color = '#00ff41';
            display.style.textShadow = '0 0 10px #00ff41, 0 0 20px #00ff41, 0 0 30px #00ff41';
            this.updateStatus('READY');
        }, 3000);
    }

    updateDisplay() {
        const formatted = this.formatTime(this.remaining);

        // Update all glitch text elements
        const glitchText = this.elements.timerDisplay.querySelector('.glitch-text');
        const glitchLayers = this.elements.timerDisplay.querySelectorAll('.glitch-layer');

        if (glitchText) {
            glitchText.textContent = formatted;
        }

        glitchLayers.forEach(layer => {
            layer.textContent = formatted;
            layer.setAttribute('data-text', formatted);
        });

        // Thêm class cảnh báo và glitch effects
        this.elements.timerDisplay.classList.remove('timer-warning', 'timer-danger', 'glitch-active', 'glitch-intense');

        if (this.remaining > 0 && this.remaining <= 60000) { // 1 phút
            this.elements.timerDisplay.classList.add('timer-danger', 'glitch-intense');
        } else if (this.remaining > 0 && this.remaining <= 300000) { // 5 phút
            this.elements.timerDisplay.classList.add('timer-warning', 'glitch-active');
        }

        // Random glitch effect during normal operation
        if (this.isRunning && Math.random() < 0.05) { // 5% chance
            this.triggerGlitch();
        }
    }

    triggerGlitch() {
        this.elements.timerDisplay.classList.add('glitch-active');
        setTimeout(() => {
            this.elements.timerDisplay.classList.remove('glitch-active');
        }, 200);
    }

    updateButton() {
        const iconSpan = this.elements.startPauseBtn.querySelector('.footer-icon');
        const labelSpan = this.elements.startPauseBtn.querySelector('.footer-label');

        if (this.isRunning) {
            iconSpan.textContent = '⏸';
            labelSpan.textContent = 'PAUSE';
            this.elements.startPauseBtn.style.borderColor = '#ffaa00';
            this.elements.startPauseBtn.style.color = '#ffaa00';
            this.updateStatus('RUNNING');
        } else if (this.isPaused) {
            iconSpan.textContent = '▶';
            labelSpan.textContent = 'RESUME';
            this.elements.startPauseBtn.style.borderColor = '#39ff14';
            this.elements.startPauseBtn.style.color = '#39ff14';
            this.updateStatus('PAUSED');
        } else {
            iconSpan.textContent = '▶';
            labelSpan.textContent = 'START';
            this.elements.startPauseBtn.style.borderColor = 'rgba(0, 255, 65, 0.5)';
            this.elements.startPauseBtn.style.color = '#00ff41';
            this.updateStatus('READY');
        }
    }

    updateStatus(status) {
        if (this.elements.statusText) {
            this.elements.statusText.textContent = status;

            // Add matrix flicker effect
            this.elements.statusText.style.animation = 'matrixFlicker 0.5s ease-in-out';
            setTimeout(() => {
                this.elements.statusText.style.animation = '';
            }, 500);
        }
    }

    updateTitle() {
        if (this.isRunning && this.remaining > 0) {
            document.title = `${this.formatTime(this.remaining)} - Focus Timer`;
        }
    }

    formatTime(milliseconds) {
        const totalSeconds = Math.ceil(milliseconds / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        if (hours > 0) {
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        } else {
            return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    playBell() {
        if (!this.elements.masterMute.checked && this.bellSound) {
            this.bellSound.currentTime = 0;
            this.bellSound.play().catch(e => console.log('Could not play bell sound:', e));
        }
    }

    showNotification() {
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                new Notification('Matrix Focus Timer', {
                    body: 'Mission Complete! Focus session finished. 🎯',
                    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>'
                });
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        this.showNotification();
                    }
                });
            }
        }
    }

    flashTitle() {
        let count = 0;
        const flashInterval = setInterval(() => {
            document.title = count % 2 === 0 ? '⚡ MISSION COMPLETE ⚡' : 'Matrix Focus Timer';
            count++;
            if (count >= 10) {
                clearInterval(flashInterval);
                document.title = 'Focus Timer - Matrix Mode';
            }
        }, 500);
    }

    // Matrix Mode Toggle
    toggleMatrixMode() {
        this.matrixMode = !this.matrixMode;

        if (this.matrixMode) {
            // Enable matrix effects
            document.body.style.background = 'linear-gradient(135deg, #0d1117 0%, #010409 50%, #0d1117 100%)';
            this.elements.matrixModeToggle.innerHTML = '<span class="text-lg">⚡</span>';
            this.updateStatus('MATRIX MODE ACTIVE');
        } else {
            // Disable matrix effects  
            document.body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
            this.elements.matrixModeToggle.innerHTML = '<span class="text-lg">🌐</span>';
            this.updateStatus('STANDARD MODE');
        }

        this.saveSetting('matrixMode', this.matrixMode);
    }

    toggleFocusMode() {
        this.isFocusMode = !this.isFocusMode;
        document.body.classList.toggle('focus-mode', this.isFocusMode);

        if (this.isFocusMode) {
            this.elements.focusModeToggle.innerHTML = '<span class="text-lg">👁️</span>';
            this.updateStatus('FOCUS MODE ACTIVE');

            // Enhance particles in focus mode
            if (window.pJSDom && window.pJSDom[0]) {
                window.pJSDom[0].pJS.particles.number.value = 50;
                window.pJSDom[0].pJS.fn.particlesRefresh();
            }
        } else {
            this.elements.focusModeToggle.innerHTML = '<span class="text-lg">◉</span>';
            this.updateStatus('FOCUS MODE OFF');

            // Restore normal particles
            if (window.pJSDom && window.pJSDom[0]) {
                window.pJSDom[0].pJS.particles.number.value = 100;
                window.pJSDom[0].pJS.fn.particlesRefresh();
            }
        }
    }

    handleVisibilityChange() {
        // Đảm bảo timer chính xác khi chuyển tab
        if (!document.hidden && this.isRunning) {
            const now = Date.now();
            this.remaining = Math.max(0, this.duration - (now - this.startTime));
            this.updateDisplay();
        }
    }

    // Storage functions
    saveSetting(key, value) {
        localStorage.setItem(`focusTimer.${key}`, JSON.stringify(value));
    }

    getSetting(key, defaultValue = null) {
        const stored = localStorage.getItem(`focusTimer.${key}`);
        return stored ? JSON.parse(stored) : defaultValue;
    }

    saveTimerState() {
        if (this.isRunning) {
            this.saveSetting('timerState', {
                startTime: this.startTime,
                duration: this.duration,
                isRunning: true
            });
        }
    }

    clearTimerState() {
        localStorage.removeItem('focusTimer.timerState');
    }

    loadSettings() {
        // Load custom time inputs
        const customMinutes = this.getSetting('customMinutes', 25);
        const customSeconds = this.getSetting('customSeconds', 0);
        this.elements.customMinutes.value = customMinutes;
        this.elements.customSeconds.value = customSeconds;

        // Load matrix mode
        const matrixMode = this.getSetting('matrixMode', true);
        this.matrixMode = matrixMode;

        // Load last duration
        const lastDuration = this.getSetting('lastDuration', 25 * 60 * 1000);
        this.setTimer(lastDuration);
    }

    restoreTimer() {
        const timerState = this.getSetting('timerState');
        if (timerState && timerState.isRunning) {
            const now = Date.now();
            const elapsed = now - timerState.startTime;
            const remaining = timerState.duration - elapsed;

            if (remaining > 0) {
                this.duration = timerState.duration;
                this.remaining = remaining;
                this.startTime = timerState.startTime;
                this.startTimer();
            } else {
                this.clearTimerState();
            }
        }
    }

    // YouTube Music Player Methods
    initYouTubePlayer() {
        if (typeof YT !== 'undefined' && YT.Player) {
            this.youtubePlayer = new YT.Player('youtube-player', {
                height: '0',
                width: '0',
                playerVars: {
                    'autoplay': 0,
                    'controls': 0,
                    'disablekb': 1,
                    'fs': 0,
                    'modestbranding': 1,
                    'rel': 0,
                    'showinfo': 0,
                    'loop': 1
                },
                events: {
                    'onReady': () => {
                        this.isYouTubeReady = true;
                        this.updateStatus('MUSIC READY');
                        // Restore selected music
                        const savedMusic = this.getSetting('selectedMusic');
                        if (savedMusic) {
                            this.elements.musicSelect.value = savedMusic;
                            this.selectMusic(savedMusic);
                        }
                    },
                    'onStateChange': (event) => this.onPlayerStateChange(event),
                    'onError': (event) => {
                        console.error('YouTube Player Error:', event.data);
                        this.updateStatus('MUSIC ERROR');
                    }
                }
            });
        }
    }

    onPlayerStateChange(event) {
        switch (event.data) {
            case YT.PlayerState.PLAYING:
                this.updateMusicStatus('PLAYING');
                break;
            case YT.PlayerState.PAUSED:
                this.updateMusicStatus('PAUSED');
                break;
            case YT.PlayerState.ENDED:
                // Loop the video
                if (this.youtubePlayer && this.currentVideoId) {
                    this.youtubePlayer.playVideo();
                }
                break;
        }
    }

    selectMusic(videoId) {
        if (!videoId) {
            this.currentVideoId = null;
            this.stopMusic();
            this.updateMusicStatus('NO MUSIC');
            return;
        }

        this.currentVideoId = videoId;

        if (this.isYouTubeReady && this.youtubePlayer) {
            this.youtubePlayer.loadVideoById({
                videoId: videoId,
                startSeconds: 0
            });
            this.updateMusicStatus('LOADED');

            // Auto play if timer is running
            if (this.isRunning) {
                setTimeout(() => this.playMusic(), 500);
            }
        } else {
            this.updateMusicStatus('LOADING...');
        }

        this.saveSetting('selectedMusic', videoId);
    }

    playMusic() {
        if (!this.currentVideoId) {
            return;
        }

        if (this.isYouTubeReady && this.youtubePlayer) {
            this.youtubePlayer.playVideo();
        } else {
            this.updateMusicStatus('PLAYER NOT READY');
        }
    }

    pauseMusic() {
        if (this.isYouTubeReady && this.youtubePlayer) {
            this.youtubePlayer.pauseVideo();
        }
    }

    stopMusic() {
        if (this.isYouTubeReady && this.youtubePlayer) {
            this.youtubePlayer.stopVideo();
            this.updateMusicStatus('STOPPED');
        }
    }

    updateMusicStatus(status) {
        // Update music select visual feedback
        if (this.elements.musicSelect) {
            if (status === 'PLAYING') {
                this.elements.musicSelect.style.borderColor = '#39ff14';
                this.elements.musicSelect.style.boxShadow = '0 0 10px rgba(57, 255, 20, 0.3)';
            } else if (status === 'PAUSED') {
                this.elements.musicSelect.style.borderColor = '#ffaa00';
                this.elements.musicSelect.style.boxShadow = '0 0 10px rgba(255, 170, 0, 0.3)';
            } else {
                this.elements.musicSelect.style.borderColor = 'rgba(0, 255, 65, 0.5)';
                this.elements.musicSelect.style.boxShadow = 'none';
            }
        }
    }
}

// YouTube API Ready Callback
function onYouTubeIframeAPIReady() {
    // Wait for timer instance to be created
    setTimeout(() => {
        if (window.focusTimer) {
            window.focusTimer.initYouTubePlayer();
        }
    }, 100);
}

// Initialize Matrix Focus Timer when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.focusTimer = new MatrixFocusTimer();

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }

    // Matrix welcome message
    console.log(`
    ███╗   ███╗ █████╗ ████████╗██████╗ ██╗██╗  ██╗
    ████╗ ████║██╔══██╗╚══██╔══╝██╔══██╗██║╚██╗██╔╝
    ██╔████╔██║███████║   ██║   ██████╔╝██║ ╚███╔╝ 
    ██║╚██╔╝██║██╔══██║   ██║   ██╔══██╗██║ ██╔██╗ 
    ██║ ╚═╝ ██║██║  ██║   ██║   ██║  ██║██║██╔╝ ██╗
    ╚═╝     ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝
    
    FOCUS TIMER v2.0 - MATRIX MODE ACTIVATED
    Welcome to the Matrix, Neo...
    `);
});