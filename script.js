document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('nameInput');
    const wishButton = document.getElementById('wishButton');
    const greetingMessage = document.getElementById('greetingMessage');
    const animationContainer = document.getElementById('animation-container');
    
    let currentAnimation = null;
    
    // Birthday message template
    const birthdayMessage = `🎉 Happy Birthday! 🎂 Wishing you a day filled with joy, laughter, and all your favorite things! 😊✨ May this new year bring you closer to achieving your dreams and goals! 💫🎈 Hope your special day is as amazing as you are! 🌟🥳🎁`;
    
    wishButton.addEventListener('click', function() {
        const name = nameInput.value.trim();
        
        if (!name) {
            alert('Please enter your name first!');
            return;
        }
        
        // Clear previous animation if exists
        if (currentAnimation) {
            clearInterval(currentAnimation);
            animationContainer.innerHTML = '';
        }
        
        // Show greeting message
        greetingMessage.innerHTML = `<strong>${birthdayMessage}</strong><br><br>Happy Birthday ${name}`;
        greetingMessage.classList.add('show');
        
        // Trigger random animation
        const animationTypes = [
            'confetti',
            'partyPopper',
            'glowingBurst',
            'floatingHearts',
            'balloonRise',
            'sparkles'
        ];
        
        const randomAnimation = animationTypes[Math.floor(Math.random() * animationTypes.length)];
        triggerAnimation(randomAnimation);
    });
    
    function triggerAnimation(type) {
        switch(type) {
            case 'confetti':
                createConfetti();
                break;
            case 'partyPopper':
                createPartyPopper();
                break;
            case 'glowingBurst':
                createGlowingBurst();
                break;
            case 'floatingHearts':
                createFloatingHearts();
                break;
            case 'balloonRise':
                createBalloonRise();
                break;
            case 'sparkles':
                createSparkles();
                break;
        }
    }
    
    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
        
        for (let i = 0; i < 150; i++) {
            setTimeout(() => {
                const piece = document.createElement('div');
                piece.className = 'confetti-piece';
                piece.style.left = Math.random() * 100 + 'vw';
                piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                piece.style.width = Math.random() * 10 + 5 + 'px';
                piece.style.height = Math.random() * 10 + 5 + 'px';
                
                animationContainer.appendChild(piece);
                
                // Remove element after animation completes
                setTimeout(() => {
                    piece.remove();
                }, 3000);
            }, i * 20);
        }
    }
    
    function createPartyPopper() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
        
        for (let i = 0; i < 50; i++) {
            const popper = document.createElement('div');
            popper.className = 'party-popper';
            popper.style.left = '50%';
            popper.style.top = '50%';
            popper.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            // Random direction
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            popper.style.setProperty('--tx', tx + 'px');
            popper.style.setProperty('--ty', ty + 'px');
            
            animationContainer.appendChild(popper);
            
            // Remove element after animation completes
            setTimeout(() => {
                popper.remove();
            }, 2000);
        }
    }
    
    function createGlowingBurst() {
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const burst = document.createElement('div');
                burst.className = 'glowing-burst';
                burst.style.left = Math.random() * 100 + 'vw';
                burst.style.top = Math.random() * 100 + 'vh';
                burst.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
                
                animationContainer.appendChild(burst);
                
                // Remove element after animation completes
                setTimeout(() => {
                    burst.remove();
                }, 1500);
            }, i * 100);
        }
    }
    
    function createFloatingHearts() {
        const hearts = ['❤️', '💖', '💘', '💝', '💗', '💓', '💞', '💕'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'floating-heart';
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.bottom = '-50px';
                
                animationContainer.appendChild(heart);
                
                // Remove element after animation completes
                setTimeout(() => {
                    heart.remove();
                }, 3000);
            }, i * 150);
        }
    }
    
    function createBalloonRise() {
        const balloons = ['🎈', '🎉', '🎊', '🎁', '🎂', '🧁'];
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const balloon = document.createElement('div');
                balloon.className = 'balloon';
                balloon.textContent = balloons[Math.floor(Math.random() * balloons.length)];
                balloon.style.left = Math.random() * 100 + 'vw';
                balloon.style.bottom = '-50px';
                
                animationContainer.appendChild(balloon);
                
                // Remove element after animation completes
                setTimeout(() => {
                    balloon.remove();
                }, 4000);
            }, i * 300);
        }
    }
    
    function createSparkles() {
        const colors = ['#ffffff', '#ffff00', '#00ffff', '#ff00ff', '#ffff99', '#99ffff'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.left = Math.random() * 100 + 'vw';
                sparkle.style.top = Math.random() * 100 + 'vh';
                sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                animationContainer.appendChild(sparkle);
                
                // Remove element after animation completes
                setTimeout(() => {
                    sparkle.remove();
                }, 2000);
            }, i * 50);
        }
    }
});