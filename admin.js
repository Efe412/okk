
// Simulated user data and tracking
let users = [];
let kickedUsers = new Set();

// Get user info (simulated)
function getUserInfo() {
    // Simulated data - in real implementation you would use actual detection
    const cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep'];
    const phones = ['iPhone', 'Samsung', 'Huawei', 'Xiaomi', 'Oppo', 'Vivo', 'OnePlus'];
    
    return {
        ip: generateRandomIP(),
        city: cities[Math.floor(Math.random() * cities.length)],
        phone: phones[Math.floor(Math.random() * phones.length)],
        joinTime: new Date(),
        isActive: true,
        id: Date.now() + Math.random()
    };
}

function generateRandomIP() {
    return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

// Add current user
function addCurrentUser() {
    const userInfo = getUserInfo();
    users.push(userInfo);
    updateUsersList();
    updateStats();
}

// Update users list
function updateUsersList() {
    const usersList = document.getElementById('usersList');
    usersList.innerHTML = '';
    
    users.forEach(user => {
        if (kickedUsers.has(user.id)) return;
        
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        userItem.innerHTML = `
            <div>${user.ip}</div>
            <div>${user.city}</div>
            <div>${user.phone}</div>
            <div>${user.joinTime.toLocaleString('tr-TR')}</div>
            <div class="${user.isActive ? 'status-active' : 'status-offline'}">
                ${user.isActive ? 'Aktif' : 'Çevrimdışı'}
            </div>
            <div>
                <button class="kick-btn" onclick="kickUser('${user.id}')" ${!user.isActive ? 'disabled' : ''}>
                    At
                </button>
            </div>
        `;
        usersList.appendChild(userItem);
    });
}

// Update statistics
function updateStats() {
    const activeUsers = users.filter(u => u.isActive && !kickedUsers.has(u.id)).length;
    const totalVisits = users.length;
    const today = new Date().toDateString();
    const todayVisits = users.filter(u => u.joinTime.toDateString() === today).length;
    
    document.getElementById('activeUsers').textContent = activeUsers;
    document.getElementById('totalVisits').textContent = totalVisits;
    document.getElementById('todayVisits').textContent = todayVisits;
}

// Kick user function
function kickUser(userId) {
    const user = users.find(u => u.id == userId);
    if (user && user.isActive) {
        kickedUsers.add(user.id);
        user.isActive = false;
        
        // Show kick modal
        const modal = document.getElementById('kickModal');
        modal.style.display = 'flex';
        
        // Hide modal after 3 seconds
        setTimeout(() => {
            modal.style.display = 'none';
        }, 3000);
        
        updateUsersList();
        updateStats();
    }
}

// Simulate random users joining
function simulateRandomUsers() {
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every 10 seconds
            const userInfo = getUserInfo();
            users.push(userInfo);
            updateUsersList();
            updateStats();
        }
        
        // Randomly make some users offline
        users.forEach(user => {
            if (user.isActive && Math.random() < 0.1) { // 10% chance to go offline
                user.isActive = false;
            }
        });
        
        updateUsersList();
        updateStats();
    }, 10000); // Every 10 seconds
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Add current user
    addCurrentUser();
    
    // Add some initial fake users
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const userInfo = getUserInfo();
            users.push(userInfo);
            updateUsersList();
            updateStats();
        }, i * 1000);
    }
    
    // Start simulating random users
    simulateRandomUsers();
    
    console.log('BTF Admin Panel yüklendi.');
});
