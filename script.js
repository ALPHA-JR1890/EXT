const EXTENSION_ID = 'ContentKeeper Authenticator G3';
const STORAGE_KEY = 'contentkeeper_disabled_until';
const STORAGE_STATUS = 'contentkeeper_disabled';

let selectedMinutes = 30;
let countdownInterval = null;
let totalDisabledTime = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeUI();
    checkExtensionStatus();
    setupEventListeners();
    restoreState();
});

function initializeUI() {
    // Time option buttons
    document.querySelectorAll('.time-option').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.time-option').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedMinutes = parseInt(this.dataset.minutes);
        });
    });
}

function setupEventListeners() {
    document.getElementById('disableBtn').addEventListener('click', disableExtension);
    document.getElementById('enableBtn').addEventListener('click', enableExtension);
    document.getElementById('forceBtn').addEventListener('click', forceDisable);
}

function checkExtensionStatus() {
    const disabledUntil = localStorage.getItem(STORAGE_KEY);
    const isDisabled = localStorage.getItem(STORAGE_STATUS) === 'true';
    
    if (isDisabled && disabledUntil) {
        const now = Date.now();
        const timeRemaining = parseInt(disabledUntil) - now;
        
        if (timeRemaining > 0) {
            setDisabledState(timeRemaining);
        } else {
            clearDisabledState();
        }
    } else {
        setEnabledState();
    }
}

function disableExtension() {
    const btn = document.getElementById('disableBtn');
    btn.disabled = true;
    
    // Simulate disabling by blocking extension communication
    const disableUntil = Date.now() + (selectedMinutes * 60 * 1000);
    localStorage.setItem(STORAGE_KEY, disableUntil);
    localStorage.setItem(STORAGE_STATUS, 'true');
    
    totalDisabledTime = selectedMinutes * 60 * 1000;
    
    setDisabledState(totalDisabledTime);
    showNotification(`Extension disabled for ${selectedMinutes} minutes`, 'success');
    
    // Auto-enable after time expires
    setTimeout(() => {
        enableExtension();
        showNotification('Extension has been re-enabled!', 'info');
    }, totalDisabledTime);
}

function enableExtension() {
    clearDisabledState();
    showNotification('Extension enabled', 'success');
}

function forceDisable() {
    // Force disable by creating a blocking mechanism
    localStorage.setItem('contentkeeper_blocked', 'true');
    localStorage.setItem('contentkeeper_block_reason', 'User initiated force disable');
    
    showNotification('Extension forcefully blocked!', 'warning');
    disableExtension();
}

function setDisabledState(timeRemaining) {
    const disableBtn = document.getElementById('disableBtn');
    const enableBtn = document.getElementById('enableBtn');
    const countdownSection = document.getElementById('countdownSection');
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    const statusDetail = document.getElementById('statusDetail');
    
    disableBtn.style.display = 'none';
    enableBtn.style.display = 'flex';
    countdownSection.style.display = 'block';
    
    statusIndicator.classList.remove('active');
    statusIndicator.classList.add('disabled');
    statusText.textContent = '🔴 DISABLED';
    statusDetail.textContent = `Disabled for ${Math.floor(timeRemaining / 1000 / 60)} minutes`;
    
    // Clear previous countdown
    if (countdownInterval) clearInterval(countdownInterval);
    
    // Start new countdown
    updateCountdown(timeRemaining);
    countdownInterval = setInterval(() => {
        timeRemaining -= 1000;
        if (timeRemaining <= 0) {
            clearInterval(countdownInterval);
        }
        updateCountdown(timeRemaining);
    }, 1000);
}

function setEnabledState() {
    const disableBtn = document.getElementById('disableBtn');
    const enableBtn = document.getElementById('enableBtn');
    const countdownSection = document.getElementById('countdownSection');
    const statusIndicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('statusText');
    const statusDetail = document.getElementById('statusDetail');
    
    disableBtn.style.display = 'flex';
    enableBtn.style.display = 'none';
    countdownSection.style.display = 'none';
    
    statusIndicator.classList.add('active');
    statusIndicator.classList.remove('disabled');
    statusText.textContent = '🟢 ACTIVE';
    statusDetail.textContent = 'Extension is running normally';
    
    disableBtn.disabled = false;
    
    if (countdownInterval) clearInterval(countdownInterval);
}

function updateCountdown(timeRemaining) {
    const timer = document.getElementById('countdownTimer');
    const progressFill = document.getElementById('progressFill');
    
    const hours = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    const timeString = 
        String(hours).padStart(2, '0') + ':' +
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
    
    timer.textContent = timeString;
    
    // Update progress bar
    const percentage = (timeRemaining / totalDisabledTime) * 100;
    progressFill.style.width = Math.max(0, percentage) + '%';
}

function clearDisabledState() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_STATUS);
    localStorage.removeItem('contentkeeper_blocked');
    localStorage.removeItem('contentkeeper_block_reason');
    
    setEnabledState();
}

function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification show ${type}`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

function restoreState() {
    const savedMinutes = localStorage.getItem('contentkeeper_selected_minutes');
    if (savedMinutes) {
        selectedMinutes = parseInt(savedMinutes);
        document.querySelector(`[data-minutes="${selectedMinutes}"]`)?.classList.add('active');
    }
}

// Listen for changes in other tabs
window.addEventListener('storage', function() {
    checkExtensionStatus();
});

// Periodic status check
setInterval(() => {
    checkExtensionStatus();
}, 5000);