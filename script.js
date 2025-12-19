document.addEventListener('DOMContentLoaded', () => {

    // Splash Screen & Background Music
    const splashScreen = document.getElementById('splash-screen');
    const enterBtn = document.getElementById('enter-btn');
    const bgMusic = document.getElementById('background-music');
    const musicToggle = document.getElementById('music-toggle');
    let isPlaying = false;

    if (bgMusic && musicToggle && splashScreen && enterBtn) {
        bgMusic.volume = 0.3; // Set volume to 30% for pleasant background music

        // Function to play music
        const playMusic = () => {
            bgMusic.muted = false;
            bgMusic.play().then(() => {
                console.log('Music playing successfully!');
                isPlaying = true;
                musicToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
                musicToggle.classList.remove('pulsing');
            }).catch(error => {
                console.log('Could not play music:', error);
                isPlaying = false;
                musicToggle.classList.add('pulsing');
            });
        };

        // Function to pause music
        const pauseMusic = () => {
            bgMusic.pause();
            isPlaying = false;
            musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
            musicToggle.classList.add('pulsing');
        };

        // Toggle button click handler
        musicToggle.addEventListener('click', () => {
            if (isPlaying) {
                pauseMusic();
            } else {
                playMusic();
            }
        });

        // Enter button - Hide splash and start music
        enterBtn.addEventListener('click', () => {
            console.log('User clicked Enter - Starting music...');

            // Resume Audio Context (for bubble sounds)
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            // Hide splash screen with animation
            splashScreen.classList.add('hidden');

            // Start music immediately
            playMusic();

            // Remove splash screen from DOM after animation
            setTimeout(() => {
                splashScreen.style.display = 'none';
            }, 500);
        });

        // Initial state - music muted, waiting for user
        musicToggle.innerHTML = '<i class="fas fa-volume-mute"></i>';
        musicToggle.classList.add('pulsing');
    }


    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Lightbox Functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    window.openLightbox = (index) => {
        if (lightbox && galleryItems[index]) {
            lightbox.style.display = 'flex';
            lightboxImg.src = galleryItems[index].src;
        }
    };

    window.closeLightbox = () => {
        if (lightbox) {
            lightbox.style.display = 'none';
        }
    };

    // Close lightbox on outside click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Video Autoplay on Scroll
    const video = document.getElementById('promo-video');
    const videoWrapper = document.querySelector('.video-wrapper');

    if (video) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play().catch(error => {
                        console.log("Autoplay prevented by browser policy", error);
                    });
                    videoWrapper.classList.add('playing');
                } else {
                    video.pause();
                    videoWrapper.classList.remove('playing');
                }
            });
        }, { threshold: 0.5 });

        observer.observe(video);
    }

    // Hero Auto Slider
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, slideInterval);
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Realistic Underwater Bubbles Generation with Cartoon Burst Effect
    // Realistic Underwater Bubbles Generation with Cartoon Burst Effect
    function createBubbles(containerSelector, count = 35, options = { autoBurst: true, clickToBurst: false }) {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        for (let i = 0; i < count; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');

            // Randomize size - smaller to larger bubbles
            const sizeValue = Math.random() * 50 + 15; // 15px to 65px
            const size = sizeValue + 'px';
            bubble.style.width = size;
            bubble.style.height = size;

            // Random horizontal position
            bubble.style.left = Math.random() * 100 + '%';

            // Choose from realistic bubble animations
            const animations = ['bubbleRiseWobble', 'bubbleRiseSlow', 'bubbleRiseFast'];
            const randomAnimation = animations[Math.floor(Math.random() * animations.length)];

            bubble.style.animationName = randomAnimation;

            // Vary animation duration based on size (smaller bubbles rise faster)
            const duration = (70 - sizeValue) / 5 + 8; // 8-18 seconds
            bubble.style.animationDuration = duration + 's';

            // Stagger the start times
            bubble.style.animationDelay = Math.random() * 8 + 's';
            bubble.style.animationTimingFunction = 'linear';
            bubble.style.animationIterationCount = 'infinite';

            // Click to Burst Implementation
            if (options.clickToBurst) {
                bubble.addEventListener('click', (e) => {
                    e.stopPropagation();
                    createBurstEffect(bubble, sizeValue);
                    bubble.style.visibility = 'hidden';
                    setTimeout(() => {
                        bubble.style.visibility = 'visible';
                    }, 1000);
                });
            }

            container.appendChild(bubble);

            // Automatic Burst Logic
            if (options.autoBurst) {
                // Randomize burst height - some bubbles burst in middle, some at top
                const burstVariation = Math.random();
                let burstPercentage;

                if (burstVariation < 0.3) {
                    burstPercentage = 0.30 + Math.random() * 0.20;
                } else if (burstVariation < 0.6) {
                    burstPercentage = 0.50 + Math.random() * 0.20;
                } else {
                    burstPercentage = 0.70 + Math.random() * 0.20;
                }

                // Create burst effect when bubble pops
                const animationDelayMs = parseFloat(bubble.style.animationDelay) * 1000;
                const durationMs = duration * 1000;
                const burstTime = durationMs * burstPercentage;

                // Function to schedule burst effect for each iteration
                const scheduleBurst = (initialDelay) => {
                    const timeToNextCycle = durationMs - burstTime;

                    // Helper to perform burst and hide bubble
                    const performBurst = () => {
                        createBurstEffect(bubble, sizeValue);
                        bubble.style.visibility = 'hidden';

                        // Restore visibility for next cycle
                        setTimeout(() => {
                            bubble.style.visibility = 'visible';
                        }, timeToNextCycle - 100); // Restore slightly before next cycle
                    };

                    setTimeout(() => {
                        performBurst();
                        // Schedule next burst
                        setInterval(() => {
                            performBurst();
                        }, durationMs);
                    }, initialDelay + burstTime);
                };

                scheduleBurst(animationDelayMs);
            }
        }
    }

    // Initialize bubbles for Hero Section (Auto burst ON, Click OFF)
    createBubbles('.bubbles-container', 35, { autoBurst: true, clickToBurst: false });

    // Initialize bubbles for Splash Screen (Auto burst OFF, Click ON - as requested)
    createBubbles('.splash-bubbles', 25, { autoBurst: false, clickToBurst: true });


    // Generate Synthetic Bubble Pop Sound (Web Audio API)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    // Try to resume audio context on ANY user interaction (click/touch)
    document.addEventListener('click', () => {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }, { once: true });

    function playPopSound(sizeValue, bubble) {
        // Remove automatic resume attempt here as it fails without gesture
        if (audioCtx.state === 'suspended') return;

        // Smart Sound Logic:
        // If sound comes from Hero Section bubbles, MUTE it while:
        // 1. Splash Screen is visible.
        // 2. OR Global Music is muted/paused.
        if (bubble) {
            const isHeroBubble = bubble.parentElement && bubble.parentElement.classList.contains('bubbles-container');
            const splashScreen = document.getElementById('splash-screen');
            const bgMusic = document.getElementById('background-music');

            // 1. Silence hero bubbles if splash screen is active
            if (isHeroBubble && splashScreen && !splashScreen.classList.contains('hidden')) {
                return;
            }

            // 2. Silence hero bubbles if global music is paused/muted
            if (isHeroBubble && bgMusic && bgMusic.paused) {
                return;
            }
        }

        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';

        // Pitch depends on bubble size: Smaller = Higher pitch
        // Range: 800Hz (small) to 400Hz (large)
        const frequency = 800 - (sizeValue * 6);
        oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        // Pitch drop (bloop effect)
        oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.5, audioCtx.currentTime + 0.1);

        // Volume logic: Hero bubbles softer, Splash bubbles louder
        let volume = 0.3; // Default (Splash)

        if (bubble && bubble.parentElement && bubble.parentElement.classList.contains('bubbles-container')) {
            volume = 0.1; // Hero bubbles (background ambient)

            // Dynamic Fade-out based on Scroll
            const hero = document.querySelector('.hero');
            if (hero) {
                const rect = hero.getBoundingClientRect();
                const heroHeight = hero.offsetHeight;

                // Calculate how much of the hero section is left in view
                // rect.bottom is distance from top of viewport to bottom of hero
                // As we scroll down, rect.bottom decreases
                // When rect.bottom is heroHeight (at top), factor is 1
                // When rect.bottom is 0 (scrolled past), factor is 0

                let fadeFactor = rect.bottom / heroHeight;

                // Clamp factor between 0 and 1
                fadeFactor = Math.max(0, Math.min(1, fadeFactor));

                // Apply fade
                volume = volume * fadeFactor;
            }
        }

        // Volume envelope - Adjusted volume
        gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    }

    function createBurstEffect(bubble, bubbleSize) {
        // Smart Visual Logic:
        // Do NOT create burst effect (visual or audio) for Hero bubbles if Splash Screen is visible.
        if (bubble) {
            const isHeroBubble = bubble.parentElement && bubble.parentElement.classList.contains('bubbles-container');
            const splashScreen = document.getElementById('splash-screen');
            if (isHeroBubble && splashScreen && !splashScreen.classList.contains('hidden')) {
                return;
            }
        }

        // Play pop sound!
        playPopSound(bubbleSize, bubble);

        // Get bubble position
        const rect = bubble.getBoundingClientRect();

        // Coordinates for viewport visibility check
        const viewportY = rect.top + rect.height / 2;

        // Only create burst if bubble is visible in viewport
        if (viewportY < 0 || viewportY > window.innerHeight) return;

        // Coordinates for absolute positioning on document body
        const centerX = rect.left + rect.width / 2 + window.scrollX;
        const centerY = rect.top + rect.height / 2 + window.scrollY;

        // Create radiating starburst lines (cartoon pop effect)
        const lineCount = 8;
        for (let i = 0; i < lineCount; i++) {
            const line = document.createElement('div');
            line.classList.add('burst-line');

            // Calculate angle in degrees for each line
            const angleDeg = (360 * i) / lineCount;

            // Line length proportional to bubble size - LONGER for bigger effect
            const length = Math.max(bubbleSize * 0.8, 25);

            line.style.left = centerX + 'px';
            line.style.top = centerY + 'px';
            line.style.width = length + 'px';
            line.style.height = '3px';
            line.style.setProperty('--line-rotation', angleDeg + 'deg');

            document.body.appendChild(line);

            // Quick burst for snappy cartoon effect!
            setTimeout(() => {
                line.remove();
            }, 200);
        }

        // Create MORE droplet particles for bigger burst
        const dropletCount = 15;
        for (let i = 0; i < dropletCount; i++) {
            const droplet = document.createElement('div');
            droplet.classList.add('water-droplet');

            // Position at bubble center
            droplet.style.left = centerX + 'px';
            droplet.style.top = centerY + 'px';

            // Random scatter direction with BIGGER distance
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 80 + 40; // 40-120px scatter
            const tx = Math.cos(angle) * distance + 'px';
            const ty = Math.sin(angle) * distance + 'px';

            droplet.style.setProperty('--droplet-x', tx);
            droplet.style.setProperty('--droplet-y', ty);

            document.body.appendChild(droplet);

            // Quick removal for fast burst
            setTimeout(() => {
                droplet.remove();
            }, 400);
        }
    }


    // Fun Hero Typography
    const heroHeading = document.querySelector('.hero-text h1');
    if (heroHeading) {
        const text = heroHeading.textContent;
        heroHeading.innerHTML = '';

        // Split text into characters but preserve words to keep wrapping correct
        const words = text.split(' ');

        words.forEach((word, wordIndex) => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = 'inline-block';
            wordSpan.style.whiteSpace = 'nowrap'; // Keep letters of a word together

            [...word].forEach(char => {
                const span = document.createElement('span');
                span.textContent = char;
                span.classList.add('fun-char');

                // Random animation properties
                const duration = Math.random() * 3 + 2 + 's'; // 2-5s
                const delay = Math.random() * 2 + 's'; // 0-2s
                const direction = Math.random() > 0.5 ? 'normal' : 'reverse';

                span.style.animation = `funky-dance ${duration} ${delay} ease-in-out infinite ${direction}`;

                wordSpan.appendChild(span);
            });

            heroHeading.appendChild(wordSpan);

            // Add space after word unless it's the last one
            if (wordIndex < words.length - 1) {
                const space = document.createTextNode(' ');
                heroHeading.appendChild(space);
            }
        });
    }
});
