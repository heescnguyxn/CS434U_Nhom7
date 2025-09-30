// Special Christmas Snow Effect
function createSnowEffect() {
    const snowContainer = document.createElement('div');
    snowContainer.id = 'snow-container';
    snowContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
        overflow: hidden;
    `;
    document.body.appendChild(snowContainer);

    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.innerHTML = '❄️';
        snowflake.style.cssText = `
            position: absolute;
            top: -20px;
            font-size: ${Math.random() * 20 + 10}px;
            opacity: ${Math.random() * 0.7 + 0.3};
            animation: snowfall ${Math.random() * 3 + 2}s linear infinite;
            left: ${Math.random() * 100}%;
        `;
        
        snowContainer.appendChild(snowflake);
        
        setTimeout(() => {
            snowflake.remove();
        }, 5000);
    }

    // Add snowfall animation
    if (!document.querySelector('#snowfall-styles')) {
        const style = document.createElement('style');
        style.id = 'snowfall-styles';
        style.textContent = `
            @keyframes snowfall {
                0% {
                    transform: translateY(-20px) rotate(0deg);
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }

    setInterval(createSnowflake, 300);
}

// Initialize snow effect on special occasions
const currentDate = new Date();
const isDecember = currentDate.getMonth() === 11;
const isWinter = [11, 0, 1].includes(currentDate.getMonth());

if (isWinter) {
    setTimeout(createSnowEffect, 2000);
}