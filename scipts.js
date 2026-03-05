// Panel Toggle
const sidePanel = document.getElementById('sidePanel');
const toggleBtn = document.getElementById('togglePanel');
const mainContent = document.getElementById('mainContent');

toggleBtn.addEventListener('click', () => {
    sidePanel.classList.toggle('collapsed');
});

// Navigation
const navItems = document.querySelectorAll('.nav-item[data-page]');
const pages = document.querySelectorAll('.page');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = item.getAttribute('data-page');
        
        // Remove active class from all nav items
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show target page
        const pageToShow = document.getElementById(targetPage + 'Page');
        if (pageToShow) {
            pageToShow.classList.add('active');
        }
    });
});

// Camera Connection
function connectCamera(cameraNum) {
    const ipInput = document.getElementById(`camera${cameraNum}IP`);
    const cameraFeed = document.getElementById(`camera${cameraNum}Feed`);
    const ip = ipInput.value;
    
    if (!ip) {
        alert('Please enter a valid IP address');
        return;
    }
    
    // Typical IP camera stream URL formats
    // You may need to adjust based on your camera model
    const streamUrl = `http://${ip}/video`;
    
    cameraFeed.src = streamUrl;
    cameraFeed.style.display = 'block';
    cameraFeed.nextElementSibling.style.display = 'none';
    
    console.log(`Connecting to Camera ${cameraNum} at ${ip}`);
}

// Settings Save
function saveSettings() {
    const settings = {
        comPort: document.getElementById('comPort').value,
        baudRate: document.getElementById('baudRate').value,
        updateRate: document.getElementById('updateRate').value,
        camera1IP: document.getElementById('camera1IPSetting').value,
        camera2IP: document.getElementById('camera2IPSetting').value
    };
    
    // Save to memory (no localStorage in Claude artifacts)
    window.appSettings = settings;
    
    // Update camera IPs if provided
    if (settings.camera1IP) {
        document.getElementById('camera1IP').value = settings.camera1IP;
    }
    if (settings.camera2IP) {
        document.getElementById('camera2IP').value = settings.camera2IP;
    }
    
    alert('Settings saved successfully!');
    console.log('Saved settings:', settings);
}

// Simulate Data Updates
function updateDashboardData() {
    // Simulate battery temperatures
    const bat1Temp = (30 + Math.random() * 5).toFixed(1);
    const bat2Temp = (30 + Math.random() * 5).toFixed(1);
    const surroundTemp = (26 + Math.random() * 4).toFixed(1);
    
    document.getElementById('battery1Temp').textContent = bat1Temp + '°C';
    document.getElementById('battery2Temp').textContent = bat2Temp + '°C';
    document.getElementById('surroundTemp').textContent = surroundTemp + '°C';
    
    // Update battery details
    document.getElementById('bat1TempDetail').textContent = bat1Temp + '°C';
    document.getElementById('bat2TempDetail').textContent = bat2Temp + '°C';
    
    // Simulate orientation changes
    const roll = (Math.random() * 2 - 1).toFixed(1);
    const yaw = (Math.random() * 360).toFixed(1);
    const pitch = (Math.random() * 2 - 1).toFixed(1);
    const speed = (20 + Math.random() * 30).toFixed(1);
    
    document.getElementById('roll').textContent = roll + '°';
    document.getElementById('yaw').textContent = yaw + '°';
    document.getElementById('pitch').textContent = pitch + '°';
    document.getElementById('speed').textContent = speed + ' km/h';
}

// Update data every 2 seconds
setInterval(updateDashboardData, 2000);

// Initialize
window.appSettings = {
    comPort: '',
    baudRate: '115200',
    updateRate: '1000',
    camera1IP: '',
    camera2IP: ''
};

console.log('Dashboard initialized');

// If running in Electron, you can add serial port communication here
// Example:
// const { ipcRenderer } = require('electron');
// ipcRenderer.on('serial-data', (event, data) => {
//     console.log('Received serial data:', data);
//     // Parse and update dashboard
// });