document.addEventListener('DOMContentLoaded', function() {
         // Customize with your girlfriend's name
         if (document.getElementById('name')) {
             document.getElementById('name').textContent = 'Paridhi'; // Her name is set here
         }
     
         // Set up all the interactive elements
         setupStarryBackground();
         setupMoon();
         setupButtons();
         setupTimeTogether();
         setupHeartShower();
         setupWishMaking();
         setupLoveReasons();
         
         // Add cosmic ambient elements
         createComet();
         setInterval(createComet, 15000);
     });
     
     // Create a fully enhanced starry background
     function setupStarryBackground() {
         // Remove any existing stars container to avoid duplicates
         const existingStars = document.querySelector('.stars');
         if (existingStars) {
             existingStars.remove();
         }
     
         const starsContainer = document.createElement('div');
         starsContainer.className = 'stars';
         document.body.appendChild(starsContainer);
         
         // Create different types of stars for more variety
         createStarGroup(150, 'star-tiny');
         createStarGroup(100, 'star-small');
         createStarGroup(50, 'star-medium');
         createStarGroup(20, 'star-large');
         
         // Create aurora effect
         const aurora = document.createElement('div');
         aurora.className = 'aurora';
         document.body.appendChild(aurora);
         
         // Create nebula effect
         const nebula = document.createElement('div');
         nebula.className = 'nebula';
         document.body.appendChild(nebula);
     }
     
     function createStarGroup(count, sizeClass) {
         const starsContainer = document.querySelector('.stars');
         
         for (let i = 0; i < count; i++) {
             const star = document.createElement('div');
             star.className = 'star ' + sizeClass;
             
             // Random position
             star.style.left = Math.random() * 100 + 'vw';
             star.style.top = Math.random() * 100 + 'vh';
             
             // Random delay for twinkling
             star.style.animationDelay = Math.random() * 10 + 's';
             
             starsContainer.appendChild(star);
         }
     }
     
     // Create an enhanced moon
     function setupMoon() {
         // Remove any existing moon to avoid duplicates
         const existingMoon = document.querySelector('.moon');
         if (existingMoon) {
             existingMoon.remove();
         }
     
         const moon = document.createElement('div');
         moon.className = 'moon';
         moon.style.position = 'absolute';
         moon.style.top = '90px';
         moon.style.right = '10px';
         moon.style.width = '120px';
         moon.style.height = '120px';
         moon.style.borderRadius = '50%';
         moon.style.background = 'radial-gradient(circle at 30% 30%, #ffffff, #c0d8ff 70%, #9eb5ec)';
         moon.style.boxShadow = '0 0 40px 20px rgba(160, 190, 255, 0.6)';
         moon.style.zIndex = '0';
         
         // Add crater details to the moon
         for (let i = 0; i < 8; i++) {
             const crater = document.createElement('div');
             crater.style.position = 'absolute';
             crater.style.width = Math.random() * 15 + 5 + 'px';
             crater.style.height = crater.style.width;
             crater.style.borderRadius = '50%';
             crater.style.background = 'rgba(203, 215, 241, 0.4)';
             crater.style.top = Math.random() * 70 + 10 + '%';
             crater.style.left = Math.random() * 70 + 10 + '%';
             moon.appendChild(crater);
         }
         
         document.body.appendChild(moon);
         
         // Add slight movement to the moon
         document.addEventListener('mousemove', function(e) {
             const moveX = (e.clientX / window.innerWidth - 0.5) * 10;
             const moveY = (e.clientY / window.innerHeight - 0.5) * 10;
             moon.style.transform = `translate(${moveX}px, ${moveY}px)`;
         });
     }
     
     // Create a comet that occasionally crosses the screen
     function createComet() {
         const comet = document.createElement('div');
         comet.className = 'comet';
         comet.style.position = 'fixed';
         comet.style.width = '3px';
         comet.style.height = '150px';
         comet.style.background = 'linear-gradient(to bottom, rgba(255,255,255,0), #fff 30%, rgba(120, 180, 255, 0.8))';
         comet.style.borderRadius = '50%';
         comet.style.zIndex = '0';
         comet.style.opacity = '0';
         comet.style.transform = 'rotate(30deg)';
         comet.style.boxShadow = '0 0 20px 5px rgba(120, 180, 255, 0.3)';
         
         // Starting position - off screen
         comet.style.top = '-50px';
         comet.style.left = Math.random() * 100 + 'vw';
         
         document.body.appendChild(comet);
         
         // Animate the comet
         setTimeout(() => {
             comet.style.transition = 'all 2s linear';
             comet.style.opacity = '1';
             comet.style.top = '120vh';
             comet.style.left = (parseInt(comet.style.left) - 300) + 'px';
         }, 100);
         
         // Remove after animation
         setTimeout(() => {
             comet.remove();
         }, 3000);
     }
     
     // Set up heart shower functionality - IMPROVED VERSION
     function setupHeartShower() {
         const showerHeartsBtn = document.getElementById('shower-hearts');
         if (showerHeartsBtn) {
             // Center the button more prominently on the page
             showerHeartsBtn.style.position = 'absolute';
             showerHeartsBtn.style.top = '480px';
             showerHeartsBtn.style.left = '49vw';
             showerHeartsBtn.style.transform = 'translate(-50%, -50%)';
             showerHeartsBtn.style.zIndex = '50';
             showerHeartsBtn.style.padding = '10px 15px';
             showerHeartsBtn.style.fontSize = '0.72rem';
             showerHeartsBtn.style.backgroundColor = 'rgba(75, 0, 130, 0.7)';
             showerHeartsBtn.style.boxShadow = '0 0 20px rgba(120, 180, 255, 0.8)';
             showerHeartsBtn.style.border = '2px solid rgba(120, 180, 255, 0.6)';
             showerHeartsBtn.style.fontWeight = 'bold';
             
             // Add pulsing animation to make button more attractive
             showerHeartsBtn.style.animation = 'button-pulse 2s infinite alternate';
     
             // Add the animation keyframes if not already present
             if (!document.querySelector('style#heart-shower-styles')) {
                 const styles = document.createElement('style');
                 styles.id = 'heart-shower-styles';
                 styles.textContent = `
                     @keyframes button-pulse {
                         0% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 20px rgba(120, 180, 255, 0.8); }
                         100% { transform: translate(-50%, -50%) scale(1.05); box-shadow: 0 0 30px rgba(120, 180, 255, 1); }
                     }
                     
                     @keyframes float-up {
                         0% { transform: translateY(0) rotate(0deg); opacity: 0; }
                         10% { opacity: 1; }
                         100% { transform: translateY(-100vh) rotate(var(--rotation)); opacity: 0; }
                     }
                     
                     .floating-symbol {
                         position: fixed;
                         font-size: 24px;
                         pointer-events: none;
                         animation: float-up var(--duration, 4s) ease-out forwards;
                         z-index: 40;
                         filter: drop-shadow(0 0 10px rgba(120, 180, 255, 0.8));
                     }
                 `;
                 document.head.appendChild(styles);
             }
     
             showerHeartsBtn.addEventListener('click', function() {
                 // Hide the button temporarily
                 this.style.opacity = '0';
                 this.style.pointerEvents = 'none';
                 
                 // More varied and interesting symbols
                 const symbols = ['❤️', '💖', '💕', '💓', '💗', '💘', '💝', '✨', '🌟', '💫', '🌠', '🦋', '🌹'];
                 
                 // Create a shower of hearts across the entire screen
                 let heartsCreated = 0;
                 
                 // Initial burst - create multiple hearts at once
                 for (let i = 0; i < 15; i++) {
                     createFloatingSymbol(symbols[Math.floor(Math.random() * symbols.length)]);
                 }
                 
                 // Continue creating hearts at intervals
                 const interval = setInterval(() => {
                     for (let i = 0; i < 5; i++) {
                         createFloatingSymbol(symbols[Math.floor(Math.random() * symbols.length)]);
                         heartsCreated += 1;
                     }
                     
                     // Stop after creating 100 hearts
                     if (heartsCreated > 100) {
                         clearInterval(interval);
                         
                         // Show the button again after the shower ends
                         setTimeout(() => {
                             showerHeartsBtn.style.opacity = '1';
                             showerHeartsBtn.style.pointerEvents = 'auto';
                         }, 3000);
                     }
                 }, 300);
                 
                 // Add special sparkle effect around the button
                 createButtonSparkle(this);
                 
                 // Create a ripple effect that expands from the center
                 createCenteredRipple();
                 
                 // Show a loving message
                 setTimeout(() => {
                     showLoveMessage();
                 }, 1500);
             });
         } else {
             // Create the button if it doesn't exist
             initializeHeartShower();
         }
     }
     
     // Create floating symbols that rise from bottom to top
     function createFloatingSymbol(symbol) {
         const element = document.createElement('div');
         element.className = 'floating-symbol';
         element.innerHTML = symbol;
         
         // Random position along the bottom of the screen
         element.style.left = Math.random() * 100 + 'vw';
         element.style.bottom = '0';
         
         // Random size for variety
         const size = Math.random() * 16 + 24;
         element.style.fontSize = size + 'px';
         
         // Random duration and rotation for natural movement
         const duration = Math.random() * 3 + 4;
         element.style.setProperty('--duration', duration + 's');
         element.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
         
         document.body.appendChild(element);
         
         // Remove when animation completes
         setTimeout(() => {
             element.remove();
         }, duration * 1000);
     }
     
     // Create a centered ripple effect
     function createCenteredRipple() {
         const ripple = document.createElement('div');
         ripple.style.position = 'fixed';
         ripple.style.top = '50%';
         ripple.style.left = '50%';
         ripple.style.transform = 'translate(-50%, -50%)';
         ripple.style.width = '10px';
         ripple.style.height = '10px';
         ripple.style.borderRadius = '50%';
         ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
         ripple.style.boxShadow = '0 0 20px rgba(120, 180, 255, 0.8)';
         ripple.style.zIndex = '30';
         
         document.body.appendChild(ripple);
         
         // Animate expansion
         setTimeout(() => {
             ripple.style.transition = 'all 2s cubic-bezier(0.1, 0.5, 0.1, 1)';
             ripple.style.width = '300vw';
             ripple.style.height = '300vw';
             ripple.style.opacity = '0';
         }, 10);
         
         // Remove after animation
         setTimeout(() => {
             ripple.remove();
         }, 2000);
     }
     
     // Display a loving message
     function showLoveMessage() {
         const messages = [
             "I love you to the moon and back! ❤️",
             "Every moment with you is magical ✨",
             "You make my heart skip a beat! 💓",
             "Forever yours, my love 💘",
             "You're my everything 💖"
         ];
         
         const message = messages[Math.floor(Math.random() * messages.length)];
         
         const messageElement = document.createElement('div');
         messageElement.textContent = message;
         messageElement.style.position = 'fixed';
         messageElement.style.top = '30%';
         messageElement.style.left = '50%';
         messageElement.style.transform = 'translate(-50%, -50%)';
         messageElement.style.color = '#fff';
         messageElement.style.fontWeight = 'bold';
         messageElement.style.fontSize = '2rem';
         messageElement.style.textShadow = '0 0 10px rgba(120, 180, 255, 1)';
         messageElement.style.zIndex = '60';
         messageElement.style.opacity = '0';
         messageElement.style.transition = 'opacity 1s';
         
         document.body.appendChild(messageElement);
         
         // Fade in
         setTimeout(() => {
             messageElement.style.opacity = '1';
         }, 100);
         
         // Fade out and remove
         setTimeout(() => {
             messageElement.style.opacity = '0';
             setTimeout(() => {
                 messageElement.remove();
             }, 1000);
         }, 4000);
     }
     
     // Create the heart shower button if it doesn't exist
     function initializeHeartShower() {
         if (!document.getElementById('shower-hearts')) {
             const heartButton = document.createElement('button');
             heartButton.id = 'shower-hearts';
             heartButton.textContent = 'Shower Some Love! 💖';
             document.body.appendChild(heartButton);
         }
         
         // Set up the heart shower functionality
         setupHeartShower();
     }
     
     function createFallingSymbol(symbol) {
         const heart = document.createElement('div');
         heart.className = 'heart';
         heart.innerHTML = symbol;
         heart.style.left = Math.random() * 100 + 'vw';
         heart.style.fontSize = Math.random() * 15 + 15 + 'px';
         heart.style.animationDuration = Math.random() * 3 + 3 + 's';
         heart.style.filter = 'drop-shadow(0 0 10px rgba(120, 180, 255, 0.8))';
         
         // Adding rotation animation
         heart.style.animationName = 'fall, spin';
         
         // Add a slight curve to the falling path
         heart.style.setProperty('--curve', (Math.random() * 200 - 100) + 'px');
         
         document.body.appendChild(heart);
         
         // Remove when animation completes
         setTimeout(() => {
             heart.remove();
         }, parseFloat(heart.style.animationDuration) * 1000);
     }
     
     // Set up wish making functionality with enhanced effects
     function setupWishMaking() {
         const wishBtn = document.getElementById('make-wish');
         if (wishBtn) {
             wishBtn.addEventListener('click', function() {
                 const flame = document.querySelector('.flame');
                 if (flame) {
                     flame.style.display = 'none';
                 }
                 
                 // Add sparkle to the cake first
                 const cake = document.querySelector('.cake');
                 if (cake) {
                     cake.style.boxShadow = '0 0 40px 20px rgba(120, 180, 255, 0.7)';
                     setTimeout(() => {
                         cake.style.boxShadow = '0 5px 20px rgba(0,0,0,0.4)';
                     }, 3000);
                 }
                 
                 // Create cosmic confetti
                 for (let i = 0; i < 150; i++) {
                     setTimeout(() => {
                         createEnhancedConfetti();
                     }, i * 20);
                 }
                 
                 // Create burst effect from the cake
                 createBurstEffect();
                 
                 setTimeout(() => {
                     // Show a custom message instead of alert
                     showCustomMessage('Your wish has been made! May the stars align to make it come true! ✨');
                     
                     // Bring back the flame
                     if (flame) {
                         setTimeout(() => {
                             flame.style.display = 'block';
                         }, 1000);
                     }
                 }, 1000);
             });
         }
     }
     
     function createEnhancedConfetti() {
         const shapes = ['circle', 'star', 'heart', 'diamond'];
         const shape = shapes[Math.floor(Math.random() * shapes.length)];
         
         const confetti = document.createElement('div');
         confetti.className = 'confetti ' + shape;
         confetti.style.position = 'absolute';
         
         // Set base styles based on shape
         if (shape === 'circle') {
             confetti.style.width = Math.random() * 8 + 5 + 'px';
             confetti.style.height = confetti.style.width;
             confetti.style.borderRadius = '50%';
         } else if (shape === 'star') {
             confetti.innerHTML = '★';
             confetti.style.fontSize = Math.random() * 10 + 8 + 'px';
             confetti.style.color = randomShimmerColor();
             confetti.style.textShadow = '0 0 5px ' + randomShimmerColor();
         } else if (shape === 'heart') {
             confetti.innerHTML = '♥';
             confetti.style.fontSize = Math.random() * 10 + 8 + 'px';
             confetti.style.color = randomShimmerColor();
         } else {
             // Diamond shape using CSS
             confetti.style.width = Math.random() * 8 + 5 + 'px';
             confetti.style.height = confetti.style.width;
             confetti.style.transform = 'rotate(45deg)';
         }
         
         // Common styles
         if (shape === 'circle' || shape === 'diamond') {
             confetti.style.backgroundColor = randomShimmerColor();
             confetti.style.boxShadow = '0 0 5px ' + randomShimmerColor();
         }
         
         // Starting position - from the cake
         const cake = document.querySelector('.cake');
         let startX = window.innerWidth / 2;
         let startY = window.innerHeight / 2;
         
         if (cake) {
             const cakeRect = cake.getBoundingClientRect();
             startX = cakeRect.left + cakeRect.width / 2;
             startY = cakeRect.top;
         }
         
         confetti.style.left = startX + 'px';
         confetti.style.top = startY + 'px';
         confetti.style.opacity = '1';
         
         document.body.appendChild(confetti);
         
         // Animate the confetti
         setTimeout(() => {
             confetti.style.transition = 'all 3s ease-out';
             
             // Random end positions
             const angle = Math.random() * Math.PI * 2;
             const distance = Math.random() * 400 + 100;
             const endX = startX + Math.cos(angle) * distance;
             const endY = startY + Math.sin(angle) * distance;
             
             confetti.style.left = endX + 'px';
             confetti.style.top = endY + 'px';
             confetti.style.opacity = '0';
             
             // Add spinning
             const rotations = Math.random() * 5 + 2;
             confetti.style.transform += ` rotate(${rotations * 360}deg)`;
         }, 10);
         
         // Remove after animation
         setTimeout(() => {
             confetti.remove();
         }, 3000);
     }
     
     function createBurstEffect() {
         const burst = document.createElement('div');
         burst.style.position = 'absolute';
         burst.style.width = '10px';
         burst.style.height = '10px';
         burst.style.borderRadius = '50%';
         burst.style.backgroundColor = '#fff';
         
         // Position centered on the cake
         const cake = document.querySelector('.cake');
         if (cake) {
             const cakeRect = cake.getBoundingClientRect();
             burst.style.left = (cakeRect.left + cakeRect.width / 2) + 'px';
             burst.style.top = cakeRect.top + 'px';
         } else {
             burst.style.left = '50%';
             burst.style.top = '50%';
         }
         
         burst.style.transform = 'translate(-50%, -50%)';
         burst.style.boxShadow = '0 0 30px 15px rgba(255, 255, 255, 0.8)';
         burst.style.zIndex = '10';
         document.body.appendChild(burst);
         
         // Animate the burst
         requestAnimationFrame(() => {
             burst.style.transition = 'all 1s ease-out';
             burst.style.width = '300px';
             burst.style.height = '300px';
             burst.style.opacity = '0';
         });
         
         // Remove after animation
         setTimeout(() => {
             burst.remove();
         }, 1000);
     }
     
     function showCustomMessage(message) {
         const messageElement = document.createElement('div');
         messageElement.className = 'custom-message';
         messageElement.textContent = message;
         messageElement.style.position = 'absolute';
         messageElement.style.top = '200%';
         messageElement.style.left = '50%';
         messageElement.style.transform = 'translate(-50%, -50%)';
         messageElement.style.backgroundColor = 'rgba(23, 25, 54, 0.9)';
         messageElement.style.color = '#fff';
         messageElement.style.padding = '20px 30px';
         messageElement.style.borderRadius = '15px';
         messageElement.style.boxShadow = '0 0 30px rgba(120, 180, 255, 0.6)';
         messageElement.style.zIndex = '100';
         messageElement.style.fontSize = '1.2rem';
         messageElement.style.backdropFilter = 'blur(10px)';
         messageElement.style.border = '1px solid rgba(120, 180, 255, 0.4)';
         messageElement.style.textShadow = '0 0 5px rgba(120, 180, 255, 0.8)';
         
         document.body.appendChild(messageElement);
         
         // Add a small star animation inside the message
         const star = document.createElement('div');
         star.innerHTML = '✨';
         star.style.position = 'absolute';
         star.style.top = '10px';
         star.style.right = '10px';
         star.style.fontSize = '24px';
         star.style.animation = 'spin 2s infinite linear';
         messageElement.appendChild(star);
         
         // Add a click to dismiss
         messageElement.addEventListener('click', function() {
             messageElement.style.transition = 'all 0.3s';
             messageElement.style.opacity = '0';
             messageElement.style.transform = 'translate(-50%, -50%) scale(0.8)';
             setTimeout(() => {
                 messageElement.remove();
             }, 300);
         });
         
         // Auto dismiss after 4 seconds
         setTimeout(() => {
             messageElement.style.transition = 'all 0.5s';
             messageElement.style.opacity = '0';
             messageElement.style.transform = 'translate(-50%, -50%) scale(0.8)';
             setTimeout(() => {
                 messageElement.remove();
             }, 500);
         }, 4000);
     }
     
     // Set up love reasons with enhanced animation
     function setupLoveReasons() {
         const reasons = [
             "Your beautiful smile that lights up any room, Mithhu",
             "The way you laugh at my jokes (even the bad ones), MJ",
             "Your kindness and compassion towards everyone you meet",
             "How you always know what to say to make me feel better",
             "Your determination and passion for things you care about, Paridhi",
             "The way your eyes sparkle when you're excited, Mithhu",
             "How we can talk for hours and it feels like minutes",
             "Your incredible strength that inspires me every day, MJ",
             "The way you make ordinary moments extraordinary",
             "Just being exactly who you are - my Mithhu, my MJ - perfect in every way"
         ];
         
         let currentReason = 0;
         const reasonBtn = document.getElementById('next-reason');
         const loveReason = document.getElementById('love-reason');
         
         if (reasonBtn && loveReason) {
             reasonBtn.addEventListener('click', function() {
                 // Fade out current text
                 loveReason.style.transition = 'opacity 0.5s';
                 loveReason.style.opacity = '0';
                 
                 // Create a starburst effect around the button
                 createButtonSparkle(this);
                 
                 setTimeout(() => {
                     // Update text
                     loveReason.textContent = reasons[currentReason];
                     currentReason = (currentReason + 1) % reasons.length;
                     
                     // Fade in new text
                     loveReason.style.opacity = '1';
                     
                     // Add a subtle highlight animation to the text
                     loveReason.style.animation = 'glow 3s';
                     setTimeout(() => {
                         loveReason.style.animation = '';
                     }, 3000);
                 }, 500);
             });
         }
     }
     
     // Create a sparkle effect around an element on click
     function createButtonSparkle(element) {
         const rect = element.getBoundingClientRect();
         const centerX = rect.left + rect.width / 2;
         const centerY = rect.top + rect.height / 2;
         
         // Create multiple sparkles in a starburst pattern
         for (let i = 0; i < 20; i++) {
             const angle = (i / 20) * Math.PI * 2;
             const distance = Math.random() * 40 + 30;
             
             const sparkle = document.createElement('div');
             sparkle.className = 'sparkle';
             sparkle.style.position = 'fixed';
             sparkle.style.width = Math.random() * 5 + 2 + 'px';
             sparkle.style.height = sparkle.style.width;
             sparkle.style.borderRadius = '50%';
             sparkle.style.backgroundColor = randomShimmerColor();
             sparkle.style.boxShadow = '0 0 10px ' + randomShimmerColor();
             
             // Position at center of the element
             sparkle.style.left = centerX + 'px';
             sparkle.style.top = centerY + 'px';
             sparkle.style.zIndex = '5';
             
             document.body.appendChild(sparkle);
             
             // Animate outward
             setTimeout(() => {
                 sparkle.style.transition = 'all 0.8s ease-out';
                 sparkle.style.left = (centerX + Math.cos(angle) * distance) + 'px';
                 sparkle.style.top = (centerY + Math.sin(angle) * distance) + 'px';
                 sparkle.style.opacity = '0';
             }, 10);
             
             // Remove after animation
             setTimeout(() => {
                 sparkle.remove();
             }, 800);
         }
     }
     
     // Setup time together counter
     function setupTimeTogether() {
         updateTimeTogether();
         setInterval(updateTimeTogether, 1000);
     }
     
     // Calculate time together with enhanced animation
     function updateTimeTogether() {
         // Your actual anniversary date: year, month (0-11), day
         const anniversary = new Date(2021, 11, 29); // December 29, 2021
         const now = new Date();
         
         const diff = now - anniversary;
         
         const days = Math.floor(diff / (1000 * 60 * 60 * 24));
         const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
         const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
         const seconds = Math.floor((diff % (1000 * 60)) / 1000);
         
         const timeElement = document.getElementById('time-together');
         if (timeElement) {
             timeElement.innerHTML = `
                 <span class="time-value">${days}</span> days, 
                 <span class="time-value">${hours}</span> hours, 
                 <span class="time-value">${minutes}</span> minutes, 
                 <span class="time-value">${seconds}</span> seconds
             `;
             
             // Add pulsing animation to the changing seconds
             const secondsElement = timeElement.querySelectorAll('.time-value')[3];
             secondsElement.style.animation = 'pulse 0.5s';
             setTimeout(() => {
                 secondsElement.style.animation = '';
             }, 500);
         }
     }     
     
     // Setup all buttons with hover and click effects
     function setupButtons() {
         const buttons = document.querySelectorAll('button');
         buttons.forEach(button => {
             // Add ripple effect
             button.addEventListener('click', function(e) {
                 const ripple = document.createElement('span');
                 ripple.className = 'ripple';
                 
                 const rect = this.getBoundingClientRect();
                 const x = e.clientX - rect.left;
                 const y = e.clientY - rect.top;
                 
                 ripple.style.position = 'absolute';
                 ripple.style.width = '5px';
                 ripple.style.height = '5px';
                 ripple.style.borderRadius = '50%';
                 ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
                 ripple.style.left = x + 'px';
                 ripple.style.top = y + 'px';
                 ripple.style.transform = 'translate(-50%, -50%)';
                 ripple.style.animation = 'ripple 0.8s linear forwards';
                 
                 this.appendChild(ripple);
                 
                 setTimeout(() => {
                     ripple.remove();
                 }, 800);
             });
             
             // Add glow effect on hover
             button.addEventListener('mouseover', function() {
                 this.style.boxShadow = '0 0 25px rgba(120, 180, 255, 0.8)';
             });
             
             button.addEventListener('mouseout', function() {
                 this.style.boxShadow = '0 0 15px rgba(120, 180, 255, 0.4)';
             });
         });
     }
     
     // Helper function for generating cosmic colors
     function randomShimmerColor() {
         const colors = [
             'rgba(120, 180, 255, 0.9)', // Blue
             'rgba(160, 165, 223, 0.9)', // Purple-blue
             'rgba(200, 210, 255, 0.9)', // Light blue
             'rgba(142, 142, 255, 0.9)', // Purple
             'rgba(176, 196, 255, 0.9)', // Sky blue
             'rgba(255, 255, 255, 0.9)', // White
             'rgba(180, 200, 255, 0.9)'  // Pale blue
         ];
         return colors[Math.floor(Math.random() * colors.length)];
     }
     
     // Add CSS for new animations
     const extraStyles = document.createElement('style');
     extraStyles.textContent = `
     @keyframes ripple {
         0% { width: 0; height: 0; opacity: 0.5; }
         100% { width: 200px; height: 200px; opacity: 0; }
     }
     
     @keyframes pulse {
         0% { transform: scale(1); text-shadow: 0 0 5px rgba(120, 180, 255, 0.7); }
         50% { transform: scale(1.1); text-shadow: 0 0 15px rgba(120, 180, 255, 1); }
         100% { transform: scale(1); text-shadow: 0 0 5px rgba(120, 180, 255, 0.7); }
     }
     
     @keyframes spin {
         0% { transform: rotate(0deg); }
         100% { transform: rotate(360deg); }
     }
     
     .time-value {
         color: #fff;
         font-weight: bold;
         text-shadow: 0 0 10px rgba(120, 180, 255, 0.7);
     }
     
     .star-tiny {
         width: 1px;
         height: 1px;
         animation-duration: 4s;
     }
     
     .star-small {
         width: 2px;
         height: 2px;
         animation-duration: 6s;
         box-shadow: 0 0 2px #fff;
     }
     
     .star-medium {
         width: 3px;
         height: 3px;
         animation-duration: 8s;
         box-shadow: 0 0 3px 1px rgba(255, 255, 255, 0.8);
     }
     
     .star-large {
         width: 4px;
         height: 4px;
         animation-duration: 10s;
         box-shadow: 0 0 4px 2px rgba(255, 255, 255, 0.8);
     }
     
     @keyframes fall {
         0% { 
             transform: translateY(0) translateX(calc(var(--curve, 0) * sin(0rad))); 
             opacity: 1; 
         }
         50% { 
             transform: translateY(50vh) translateX(calc(var(--curve, 0) * sin(3.14rad))); 
         }
         100% { 
             transform: translateY(100vh) translateX(calc(var(--curve, 0) * sin(6.28rad))); 
             opacity: 0; 
         }
     }
     
     @keyframes spin {
         from { transform: rotate(0deg); }
         to { transform: rotate(360deg); }
     }
     
     .custom-message {
         animation: appear 0.5s;
     }
     
     @keyframes appear {
         from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
         to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
     }
     `;
     document.head.appendChild(extraStyles);

     // Modal logic for memory photos
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".memory img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    modalImg.alt = img.alt;
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
