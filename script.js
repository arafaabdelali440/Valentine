// --- LOCK SCREEN LOGIC ---
const enterBtn = document.getElementById('enterBtn');
const passwordInput = document.getElementById('passwordInput');
const bearMessage = document.getElementById('bear-message');
const lockScreen = document.getElementById('lock-screen');
const mainContent = document.getElementById('main-content');

// The correct date (Change this to match strictly if you want)
const correctDate = "01 June"; 

enterBtn.addEventListener('click', () => {
    const userInput = passwordInput.value.trim(); // Removes extra spaces

    if (userInput.toLowerCase() === correctDate.toLowerCase()) {
        // SCENARIO 1: She typed it right
        bearMessage.style.backgroundColor = "#d4edda"; // Turn bubble green
        bearMessage.innerText = "Yay! Congrats! Welcome inside ❤️";
        
        setTimeout(() => {
            unlockWebsite();
        }, 1500); // Wait 1.5 seconds so she can read it

    } else {
        // SCENARIO 2: She typed it wrong (The Cute Fail-Safe)
        bearMessage.style.backgroundColor = "#fff3cd"; // Turn bubble yellowish
        bearMessage.innerText = "Maybe the date is wrong... but I’d never say no to you anyway! ❤️";
        
        setTimeout(() => {
            unlockWebsite();
        }, 3000); // Wait 3 seconds so she can read the cute message
    }
});

function unlockWebsite() {
    lockScreen.style.opacity = "0"; // Fade out lock screen
    mainContent.style.filter = "blur(0)"; // Un-blur the main site
    mainContent.style.pointerEvents = "auto"; // Make site clickable
    
    // Remove the lock screen from HTML after fade out
    setTimeout(() => {
        lockScreen.style.display = "none";
    }, 1000);
}

// --- MAIN WEBSITE LOGIC (From before) ---
const surpriseBtn = document.getElementById('surpriseBtn');
const overlay = document.getElementById('message-overlay');
const closeBtn = document.getElementById('closeBtn');

surpriseBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    // A little extra magic for the person making the site:
    console.log("Surprise displayed! Love level: 100%");
});

closeBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
});