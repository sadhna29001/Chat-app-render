const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

// Import custom data structures
const Stack = require('./dataStructures/Stack');
const LinkedList = require('./dataStructures/LinkedList');
const HashMap = require('./dataStructures/HashMap');
const HashSet = require('./dataStructures/HashSet');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static files
app.use(express.static(path.join(__dirname, '../client')));

// Data structure instances
const messageHistory = new LinkedList();     // Store all messages in linked list
const userSessions = new HashMap();          // Store user sessions (wsId -> user data)
const activeUsers = new HashSet();           // Track active user IDs
const messageStack = new Stack();            // Store recent messages for quick access
const messagesByUser = new HashMap();        // Store messages by user ID
const onlineUsers = new HashSet();           // Track online user names

// Message ID counter
let messageIdCounter = 1;

// Broadcast message to all connected clients
function broadcast(data, excludeWs = null) {
    wss.clients.forEach(client => {
        if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
}

// Generate unique user ID
function generateUserId() {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// WebSocket connection handler
wss.on('connection', (ws) => {
    console.log('New client connected');
    
    const userId = generateUserId();
    let username = null;

    // Store user session
    userSessions.set(userId, {
        id: userId,
        ws: ws,
        username: null,
        connectedAt: new Date()
    });

    activeUsers.add(userId);

    // Send connection success
    ws.send(JSON.stringify({
        type: 'connected',
        userId: userId,
        message: 'Connected to chat server'
    }));

    // Handle incoming messages
    ws.on('message', (message) => {
        try {
            const data = JSON.parse(message);

            switch (data.type) {
                case 'join':
                    // User joining with username
                    username = data.username;
                    
                    // Update user session
                    const session = userSessions.get(userId);
                    session.username = username;
                    userSessions.set(userId, session);

                    // Add to online users
                    onlineUsers.add(username);

                    // Send recent message history (last 50 messages)
                    const recentMessages = messageHistory.getLastN(50);
                    ws.send(JSON.stringify({
                        type: 'history',
                        messages: recentMessages
                    }));

                    // Broadcast user joined
                    broadcast({
                        type: 'user_joined',
                        username: username,
                        timestamp: new Date().toISOString(),
                        onlineUsers: onlineUsers.toArray()
                    }, ws);

                    // Send online users to new user
                    ws.send(JSON.stringify({
                        type: 'online_users',
                        users: onlineUsers.toArray()
                    }));

                    console.log(`User ${username} joined (${userId})`);
                    break;

                case 'message':
                    // Handle chat message
                    if (!username) {
                        ws.send(JSON.stringify({
                            type: 'error',
                            message: 'Please join with a username first'
                        }));
                        return;
                    }

                    const messageData = {
                        id: messageIdCounter++,
                        username: username,
                        userId: userId,
                        text: data.text,
                        timestamp: new Date().toISOString()
                    };

                    // Store in linked list (all messages)
                    messageHistory.append(messageData);

                    // Push to stack (for quick recent access)
                    messageStack.push(messageData);
                    if (messageStack.size() > 100) {
                        // Keep only last 100 messages in stack
                        const temp = new Stack();
                        const messages = messageStack.getAll();
                        messages.slice(-100).forEach(msg => temp.push(msg));
                        messageStack.items = temp.items;
                        messageStack.top = temp.top;
                    }

                    // Store in HashMap by user
                    if (!messagesByUser.has(userId)) {
                        messagesByUser.set(userId, []);
                    }
                    const userMessages = messagesByUser.get(userId);
                    userMessages.push(messageData);
                    messagesByUser.set(userId, userMessages);

                    // Broadcast message
                    broadcast({
                        type: 'message',
                        message: messageData
                    });

                    console.log(`Message from ${username}: ${data.text}`);
                    console.log(`Total messages in history: ${messageHistory.size()}`);
                    console.log(`Messages in stack: ${messageStack.size()}`);
                    console.log(`Active users: ${activeUsers.getSize()}`);
                    break;

                case 'typing':
                    // Broadcast typing indicator
                    if (username) {
                        broadcast({
                            type: 'typing',
                            username: username
                        }, ws);
                    }
                    break;

                case 'get_stats':
                    // Send statistics about data structures usage
                    ws.send(JSON.stringify({
                        type: 'stats',
                        stats: {
                            totalMessages: messageHistory.size(),
                            stackSize: messageStack.size(),
                            activeUsers: activeUsers.getSize(),
                            onlineUsers: onlineUsers.getSize(),
                            userSessionsCount: userSessions.getSize(),
                            messagesInHashMap: messagesByUser.keys().length
                        }
                    }));
                    break;

                default:
                    console.log('Unknown message type:', data.type);
            }
        } catch (error) {
            console.error('Error processing message:', error);
            ws.send(JSON.stringify({
                type: 'error',
                message: 'Error processing your message'
            }));
        }
    });

    // Handle client disconnect
    ws.on('close', () => {
        console.log('Client disconnected');

        if (username) {
            onlineUsers.delete(username);
            
            // Broadcast user left
            broadcast({
                type: 'user_left',
                username: username,
                timestamp: new Date().toISOString(),
                onlineUsers: onlineUsers.toArray()
            });

            console.log(`User ${username} left`);
        }

        // Remove from active users and sessions
        activeUsers.delete(userId);
        userSessions.delete(userId);

        console.log(`Active users: ${activeUsers.getSize()}`);
    });

    // Handle errors
    ws.on('error', (error) => {
        console.error('WebSocket error:', error);
    });
});

// REST API endpoint to get server stats
app.get('/api/stats', (req, res) => {
    res.json({
        totalMessages: messageHistory.size(),
        stackSize: messageStack.size(),
        activeUsers: activeUsers.getSize(),
        onlineUsers: onlineUsers.getSize(),
        userSessions: userSessions.getSize(),
        dataStructures: {
            linkedList: 'Message History Storage',
            stack: 'Recent Messages Cache',
            hashMap: 'User Sessions & Messages by User',
            hashSet: 'Active Users & Online Users Tracking',
            array: 'Internal storage in data structures'
        }
    });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`\n🚀 Chat Server Started!`);
    console.log(`📡 Server running on http://localhost:${PORT}`);
    console.log(`\n📊 Data Structures in Use:`);
    console.log(`   • LinkedList: Message history with efficient insertion`);
    console.log(`   • Stack: Recent messages cache`);
    console.log(`   • HashMap: User sessions & message indexing`);
    console.log(`   • HashSet: Active/online users tracking`);
    console.log(`   • Arrays: Base storage in all structures\n`);
});
