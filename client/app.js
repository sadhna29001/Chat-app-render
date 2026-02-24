// WebSocket connection
let ws = null;
let username = null;
let userId = null;
let typingTimeout = null;

// DOM elements
const loginScreen = document.getElementById('loginScreen');
const chatScreen = document.getElementById('chatScreen');
const usernameInput = document.getElementById('usernameInput');
const joinBtn = document.getElementById('joinBtn');
const logoutBtn = document.getElementById('logoutBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesArea = document.getElementById('messagesArea');
const onlineUsers = document.getElementById('onlineUsers');
const onlineCount = document.getElementById('onlineCount');
const typingIndicator = document.getElementById('typingIndicator');
const userWelcome = document.getElementById('userWelcome');
const connectionStatus = document.getElementById('connectionStatus');
const statsBtn = document.getElementById('statsBtn');
const statsModal = document.getElementById('statsModal');
const closeModal = document.getElementById('closeModal');
const modalStats = document.getElementById('modalStats');

// Stats elements
const totalMessages = document.getElementById('totalMessages');
const activeUsers = document.getElementById('activeUsers');
const stackSize = document.getElementById('stackSize');

// Initialize WebSocket connection
function connectWebSocket() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    ws = new WebSocket(`${protocol}//${host}`);

    ws.onopen = () => {
        console.log('Connected to server');
        showConnectionStatus('Connected', true);
    };

    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        handleMessage(data);
    };

    ws.onclose = () => {
        console.log('Disconnected from server');
        showConnectionStatus('Disconnected', false);
        setTimeout(() => {
            if (username) {
                connectWebSocket();
            }
        }, 3000);
    };

    ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        showConnectionStatus('Connection Error', false);
    };
}

// Handle incoming messages
function handleMessage(data) {
    switch (data.type) {
        case 'connected':
            userId = data.userId;
            console.log('Assigned user ID:', userId);
            break;

        case 'history':
            // Display message history
            data.messages.forEach(msg => {
                displayMessage(msg, false);
            });
            scrollToBottom();
            break;

        case 'message':
            displayMessage(data.message);
            updateStats();
            break;

        case 'user_joined':
            displaySystemMessage(`${data.username} joined the chat`);
            updateOnlineUsers(data.onlineUsers);
            break;

        case 'user_left':
            displaySystemMessage(`${data.username} left the chat`);
            updateOnlineUsers(data.onlineUsers);
            break;

        case 'online_users':
            updateOnlineUsers(data.users);
            break;

        case 'typing':
            showTypingIndicator(data.username);
            break;

        case 'stats':
            updateStatsDisplay(data.stats);
            break;

        case 'error':
            alert(data.message);
            break;

        default:
            console.log('Unknown message type:', data.type);
    }
}

// Display a message
function displayMessage(message, animate = true) {
    const messageDiv = document.createElement('div');
    const isOwn = message.username === username;
    
    messageDiv.className = `message ${isOwn ? 'own' : 'other'}`;
    if (animate) {
        messageDiv.style.animation = 'fadeIn 0.3s ease';
    }

    const time = new Date(message.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageDiv.innerHTML = `
        <div class="message-header">
            <span class="message-username">${escapeHtml(message.username)}</span>
            <span class="message-time">${time}</span>
        </div>
        <div class="message-text">${escapeHtml(message.text)}</div>
    `;

    messagesArea.appendChild(messageDiv);
    scrollToBottom();
}

// Display system message
function displaySystemMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'system-message';
    messageDiv.textContent = text;
    messagesArea.appendChild(messageDiv);
    scrollToBottom();
}

// Update online users list
function updateOnlineUsers(users) {
    onlineUsers.innerHTML = '';
    onlineCount.textContent = users.length;
    
    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.className = 'user-item';
        userDiv.textContent = user;
        onlineUsers.appendChild(userDiv);
    });

    // Update active users count
    activeUsers.textContent = users.length;
}

// Show typing indicator
function showTypingIndicator(user) {
    typingIndicator.textContent = `${user} is typing...`;
    
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        typingIndicator.textContent = '';
    }, 3000);
}

// Send typing indicator
function sendTypingIndicator() {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'typing'
        }));
    }
}

// Update stats
function updateStats() {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'get_stats'
        }));
    }
}

// Update stats display
function updateStatsDisplay(stats) {
    totalMessages.textContent = stats.totalMessages;
    activeUsers.textContent = stats.activeUsers;
    stackSize.textContent = stats.stackSize;
}

// Show detailed stats modal
function showStatsModal() {
    fetch('/api/stats')
        .then(response => response.json())
        .then(stats => {
            modalStats.innerHTML = `
                <div class="modal-stat-item">
                    <h4>📊 Total Messages</h4>
                    <p>${stats.totalMessages} messages stored in LinkedList</p>
                </div>
                <div class="modal-stat-item">
                    <h4>📚 Stack Size</h4>
                    <p>${stats.stackSize} recent messages cached</p>
                </div>
                <div class="modal-stat-item">
                    <h4>👥 Active Users</h4>
                    <p>${stats.activeUsers} users in HashSet</p>
                </div>
                <div class="modal-stat-item">
                    <h4>🟢 Online Users</h4>
                    <p>${stats.onlineUsers} users currently online</p>
                </div>
                <div class="modal-stat-item">
                    <h4>🔐 User Sessions</h4>
                    <p>${stats.userSessions} sessions in HashMap</p>
                </div>
                <div class="modal-stat-item">
                    <h4>🔧 Data Structures Usage</h4>
                    <ul style="margin-top: 10px; padding-left: 20px;">
                        ${Object.entries(stats.dataStructures).map(([key, value]) => 
                            `<li><strong>${key}:</strong> ${value}</li>`
                        ).join('')}
                    </ul>
                </div>
            `;
            statsModal.classList.add('active');
        })
        .catch(error => {
            console.error('Error fetching stats:', error);
            alert('Failed to fetch statistics');
        });
}

// Show connection status
function showConnectionStatus(message, isConnected) {
    connectionStatus.textContent = message;
    connectionStatus.className = `connection-status ${isConnected ? 'connected' : 'disconnected'}`;
    connectionStatus.style.display = 'block';
    
    setTimeout(() => {
        connectionStatus.style.display = 'none';
    }, 3000);
}

// Scroll to bottom of messages
function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Join chat
function joinChat() {
    const name = usernameInput.value.trim();
    
    if (!name) {
        alert('Please enter a username');
        return;
    }

    if (name.length > 20) {
        alert('Username must be 20 characters or less');
        return;
    }

    username = name;
    
    // Connect to WebSocket
    connectWebSocket();
    
    // Wait for connection then send join message
    const checkConnection = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
            clearInterval(checkConnection);
            
            ws.send(JSON.stringify({
                type: 'join',
                username: username
            }));
            
            // Switch to chat screen
            loginScreen.classList.remove('active');
            chatScreen.classList.add('active');
            userWelcome.textContent = `Welcome, ${username}!`;
            messageInput.focus();
            
            // Start periodic stats update
            setInterval(updateStats, 5000);
        }
    }, 100);
}

// Send message
function sendMessage() {
    const text = messageInput.value.trim();
    
    if (!text) return;
    
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'message',
            text: text
        }));
        
        messageInput.value = '';
        messageInput.focus();
    } else {
        alert('Not connected to server');
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        if (ws) {
            ws.close();
        }
        username = null;
        userId = null;
        messagesArea.innerHTML = '';
        chatScreen.classList.remove('active');
        loginScreen.classList.add('active');
        usernameInput.value = '';
    }
}

// Event listeners
joinBtn.addEventListener('click', joinChat);

usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        joinChat();
    }
});

sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    sendTypingIndicator();
});

logoutBtn.addEventListener('click', logout);

statsBtn.addEventListener('click', showStatsModal);

closeModal.addEventListener('click', () => {
    statsModal.classList.remove('active');
});

// Close modal when clicking outside
statsModal.addEventListener('click', (e) => {
    if (e.target === statsModal) {
        statsModal.classList.remove('active');
    }
});

// Focus username input on load
window.addEventListener('load', () => {
    usernameInput.focus();
});

// Handle browser close/refresh
window.addEventListener('beforeunload', () => {
    if (ws) {
        ws.close();
    }
});
