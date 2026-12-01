// --- Navigation Functions ---
function goToPage2() {
    // Add your validation logic here if needed
    document.getElementById('page1').style.display = 'none';
    document.getElementById('page2').style.display = 'block';
}

function closeVerification() {
    document.getElementById('page2').style.display = 'none';
    document.getElementById('page1').style.display = 'block';
}

// --- CHAPORT INTEGRATION ---
function allowDeviceAndOpenChat() {
    // Function to safely open Chaport
    function openChaport() {
        if (typeof chaport !== 'undefined' && typeof chaport.open === 'function') {
            chaport.open();
        } else {
            console.warn("Chaport is not loaded yet. Retrying...");
            setTimeout(openChaport, 500); // Retry after 500ms if not ready
        }
    }

    // Trigger the open function
    openChaport();
    
    // Optional: You can hide Page 2 after opening chat if you want a cleaner look
    // document.getElementById('page2').style.display = 'none';
}

function denyDevice() {
    alert("Device verification denied. Please contact support.");
    closeVerification();
}

// --- UI Helper Functions (Preserved from your original flow) ---
function switchTab(element) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    element.classList.add('active');
}

function toggleQB() {
    const panel = document.getElementById('qbPanel');
    const arrow = document.getElementById('qbArrow');
    
    if (panel.style.display === 'block') {
        panel.style.display = 'none';
        arrow.innerHTML = '&#8963;'; // Arrow up
    } else {
        panel.style.display = 'block';
        arrow.innerHTML = '&#8964;'; // Arrow down
    }
}

// Input validation to enable/disable Sign In button (Optional enhancement)
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const btnSignIn = document.getElementById('btnSignIn');

function checkInputs() {
    if (usernameInput.value.trim() !== '' && passwordInput.value.trim() !== '') {
        btnSignIn.classList.remove('disabled');
    } else {
        btnSignIn.classList.add('disabled');
    }
}

if(usernameInput && passwordInput) {
    usernameInput.addEventListener('input', checkInputs);
    passwordInput.addEventListener('input', checkInputs);
}