// Создание падающих лепестков
function createPetal() {
    const petals = ['🌸', '🌺', '', '', '🌼', '🌹', '💐'];
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + 'vw';
    petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
    petal.style.fontSize = (Math.random() * 20 + 20) + 'px';
    petal.style.opacity = Math.random() * 0.6 + 0.4;
    
    document.getElementById('petalsContainer').appendChild(petal);
    
    setTimeout(() => {
        petal.remove();
    }, 10000);
}

// Запуск создания лепестков
setInterval(createPetal, 500);

// Создание взрыва цветов
function createFlowerBurst() {
    const flowers = ['🌸', '', '🌻', '🌷', '🌼', '🌹'];
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'burst-flower';
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = 200 + Math.random() * 200;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            flower.style.left = centerX + 'px';
            flower.style.top = centerY + 'px';
            flower.style.setProperty('--tx', tx + 'px');
            flower.style.setProperty('--ty', ty + 'px');
            
            document.body.appendChild(flower);
            
            setTimeout(() => {
                flower.remove();
            }, 1500);
        }, i * 50);
    }
    
    // Эффект нажатия на кнопку
    showNotification('💐 Цветы отправлены! 💐');
}

// Создание летающих сердечек
function toggleHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['❤️', '💖', '💗', '💓', '💕'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = (Math.random() * window.innerWidth) + 'px';
            heart.style.top = (window.innerHeight - 100) + 'px';
            heart.style.animationDelay = (Math.random() * 0.5) + 's';
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 200);
    }
    
    showNotification('💖 Обнимаю крепко! 💖');
}

// Управление музыкой
let musicPlaying = false;
function toggleMusic() {
    const music = document.getElementById('music');
    const btn = document.querySelector('.btn-music');
    
    if (musicPlaying) {
        music.pause();
        btn.textContent = '🎵 Включить музыку';
        btn.style.background = 'linear-gradient(45deg, #a29bfe, #74b9ff)';
    } else {
        music.play().catch(e => {
            showNotification('🎵 Добавьте файл spring-music.mp3 для музыки');
        });
        btn.textContent = '⏸ Пауза';
        btn.style.background = 'linear-gradient(45deg, #00b894, #55efc4)';
    }
    
    musicPlaying = !musicPlaying;
}

// Показ уведомлений
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, #fd79a8, #a29bfe);
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        font-weight: bold;
        font-size: 1.2em;
        z-index: 10000;
        animation: slideDown 0.5s ease-out;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Добавление анимаций для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translate(-50%, -100px); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
    }
    @keyframes slideUp {
        from { transform: translate(-50%, 0); opacity: 1; }
        to { transform: translate(-50%, -100px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Интерактивность при движении мыши
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1000);
}

// Пасхалка - секретное поздравление при тройном клике
let clickCount = 0;
let clickTimer;

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('main-gif')) {
        clickCount++;
        
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 500);
        
        if (clickCount === 3) {
            showSecretMessage();
            clickCount = 0;
        }
    }
});

function showSecretMessage() {
    const colors = ['#fd79a8', '#a29bfe', '#fdcb6e', '#00b894', '#e84393'];
    let colorIndex = 0;
    
    const secretMsg = document.createElement('div');
    secretMsg.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            z-index: 10000;
            text-align: center;
            max-width: 90%;
            animation: popIn 0.5s ease-out;
        ">
            <h2 style="color: ${colors[colorIndex]}; margin-bottom: 20px; font-family: 'Pacifico', cursive; font-size: 2.5em;">
                🌟 Секретное послание! 🌟
            </h2>
            <p style="font-size: 1.3em; line-height: 1.6; color: #2d3436;">
                Мама, ты самая лучшая!<br>
                Я тебя очень люблю!<br>
                Спасибо за всё!<br>
                <span style="color: #e84393; font-weight: bold;">Твой Дима</span> ❤️
            </p>
            <button onclick="this.closest('div[style*=fixed]').remove()" 
                style="margin-top: 20px; padding: 10px 30px; border: none; 
                background: linear-gradient(45deg, #fd79a8, #a29bfe); 
                color: white; border-radius: 25px; cursor: pointer; font-size: 1.1em;">
                Закрыть
            </button>
        </div>
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; 
            background: rgba(0,0,0,0.5); z-index: 9999;" 
            onclick="this.nextElementSibling.remove(); this.remove();"></div>
    `;
    
    document.body.appendChild(secretMsg);
}

// Анимация появления
const animateStyle = document.createElement('style');
animateStyle.textContent = `
    @keyframes popIn {
        from { transform: translate(-50%, -50%) scale(0); }
        to { transform: translate(-50%, -50%) scale(1); }
    }
`;
document.head.appendChild(animateStyle);

// Автоматическое создание конфетти при загрузке
window.addEventListener('load', () => {
    setTimeout(() => {
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                createPetal();
            }, i * 100);
        }
    }, 1000);
});

// Добавление эффекта параллакса
document.addEventListener('mousemove', (e) => {
    const flowers = document.querySelectorAll('.flower');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    flowers.forEach((flower, index) => {
        const speed = (index + 1) * 10;
        const xOffset = (0.5 - x) * speed;
        const yOffset = (0.5 - y) * speed;
        flower.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});