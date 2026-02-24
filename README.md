# 💬 Real-Time Chat Application with Custom Data Structures

A full-stack chat application built from scratch to demonstrate the practical implementation and usage of fundamental data structures including **Arrays**, **Stacks**, **Linked Lists**, **HashMaps**, and **HashSets**.

## 🎯 Project Overview

This project showcases how various data structures are used in a real-world application. Each data structure serves a specific purpose in managing chat functionality efficiently.

## 🔧 Data Structures Implementation

### 1. **Arrays** 📋
- **Location**: Base storage in all data structures
- **Usage**: Internal storage mechanism for Stack, HashMap buckets, and HashSet
- **Purpose**: Foundation for other data structures

### 2. **Stack** 📚
- **Location**: `server/dataStructures/Stack.js`
- **Usage**: Recent messages cache (Last 100 messages)
- **Purpose**: Quick access to recent messages with LIFO (Last In, First Out) operations
- **Operations**: push(), pop(), peek(), isEmpty(), size()

### 3. **Linked List** 🔗
- **Location**: `server/dataStructures/LinkedList.js`
- **Usage**: Complete message history storage
- **Purpose**: Efficient insertion and deletion of messages, maintaining chronological order
- **Operations**: append(), prepend(), remove(), getAt(), getLastN(), toArray()
- **Type**: Doubly Linked List for bidirectional traversal

### 4. **HashMap** 🗺️
- **Location**: `server/dataStructures/HashMap.js`
- **Usage**: 
  - User sessions (WebSocket ID → User data)
  - Messages indexed by user ID
  - Fast O(1) lookup for user information
- **Purpose**: Efficient key-value storage and retrieval
- **Operations**: set(), get(), has(), delete(), keys(), values(), entries()

### 5. **HashSet** 📦
- **Location**: `server/dataStructures/HashSet.js`
- **Usage**:
  - Active user IDs tracking
  - Online usernames tracking
  - Unique message ID verification
- **Purpose**: Maintain unique collections, prevent duplicates
- **Operations**: add(), has(), delete(), values(), toArray()

## 📁 Project Structure

```
Full stack/
├── client/
│   ├── index.html          # Frontend HTML
│   ├── styles.css          # Styling
│   └── app.js              # Frontend JavaScript (WebSocket client)
├── server/
│   ├── dataStructures/
│   │   ├── Stack.js        # Custom Stack implementation
│   │   ├── LinkedList.js   # Custom Doubly Linked List
│   │   ├── HashMap.js      # Custom HashMap implementation
│   │   └── HashSet.js      # Custom HashSet implementation
│   └── server.js           # Express + WebSocket server
├── package.json
├── .gitignore
└── README.md
```

## 🚀 Features

### Real-Time Chat
- ✅ WebSocket-based real-time messaging
- ✅ User authentication with usernames
- ✅ Online users tracking
- ✅ Typing indicators
- ✅ Message history persistence
- ✅ Connection status notifications

### Data Structure Features
- ✅ Custom implementations (not using built-in JS structures)
- ✅ Efficient message storage and retrieval
- ✅ Fast user lookup and session management
- ✅ Unique user tracking
- ✅ Real-time statistics showing data structure usage

### User Interface
- ✅ Modern, responsive design
- ✅ Dark theme with gradient background
- ✅ Online users sidebar
- ✅ Real-time statistics display
- ✅ Detailed stats modal
- ✅ Mobile-friendly layout

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

### Step 3: Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 📊 How Data Structures Are Used

### Message Flow Example:

1. **User sends a message**
   ```
   Client → WebSocket → Server
   ```

2. **Server processes message**
   ```javascript
   // Generate unique message ID (counter)
   messageId = 1, 2, 3...
   
   // Store in LinkedList (all messages)
   messageHistory.append(messageData)
   
   // Push to Stack (recent cache)
   messageStack.push(messageData)
   
   // Index in HashMap (by user)
   messagesByUser.set(userId, messages)
   
   // Track user in HashSet
   activeUsers.add(userId)
   ```

3. **Broadcast to all clients**
   ```
   Server → WebSocket → All Connected Clients
   ```

### User Session Management:

```javascript
// When user connects
const userId = generateUserId()
userSessions.set(userId, userData)  // HashMap: O(1) lookup
activeUsers.add(userId)              // HashSet: unique users
onlineUsers.add(username)            // HashSet: unique names

// When user disconnects
userSessions.delete(userId)
activeUsers.delete(userId)
onlineUsers.delete(username)
```

## 🧪 Testing the Application

1. **Open multiple browser windows** (or tabs in incognito mode)
2. **Join with different usernames** in each window
3. **Send messages** and observe real-time updates
4. **Check statistics** using the stats button (📊)
5. **Monitor console logs** to see data structure operations

## 📈 Performance Characteristics

| Data Structure | Insert | Delete | Search | Access |
|---------------|--------|--------|--------|--------|
| Array         | O(1)*  | O(n)   | O(n)   | O(1)   |
| Stack         | O(1)   | O(1)   | O(n)   | O(1)   |
| Linked List   | O(1)   | O(n)   | O(n)   | O(n)   |
| HashMap       | O(1)   | O(1)   | O(1)   | O(1)   |
| HashSet       | O(1)   | O(1)   | O(1)   | -      |

*O(1) for append, O(n) for arbitrary position insertion

## 🔍 API Endpoints

### WebSocket Events (Client → Server)
- `join` - Join chat with username
- `message` - Send a chat message
- `typing` - Send typing indicator
- `get_stats` - Request statistics

### WebSocket Events (Server → Client)
- `connected` - Connection established
- `history` - Message history
- `message` - New message received
- `user_joined` - User joined notification
- `user_left` - User left notification
- `online_users` - List of online users
- `typing` - Typing indicator
- `stats` - Statistics data
- `error` - Error message

### REST API
- `GET /api/stats` - Get server statistics

## 🎨 Customization

### Change Server Port
Edit `server/server.js`:
```javascript
const PORT = process.env.PORT || 3000;
```

### Modify Data Structure Sizes
- Stack cache size: Change limit in `server.js` (currently 100)
- HashMap/HashSet size: Modify constructor parameter (currently 53)

### Styling
Edit `client/styles.css` to customize colors, fonts, and layout.

## 📝 Console Logs

The server provides detailed logging of data structure operations:

```
🚀 Chat Server Started!
📡 Server running on http://localhost:3000

📊 Data Structures in Use:
   • LinkedList: Message history with efficient insertion
   • Stack: Recent messages cache
   • HashMap: User sessions & message indexing
   • HashSet: Active/online users tracking
   • Arrays: Base storage in all structures
```

When messages are sent:
```
Message from John: Hello World
Total messages in history: 15
Messages in stack: 15
Active users: 3
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Linux/Mac)
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm start
```

### WebSocket Connection Failed
- Check if server is running
- Verify firewall settings
- Ensure correct port number

### Messages Not Appearing
- Check browser console for errors
- Verify WebSocket connection status
- Refresh the page and rejoin

## 🎓 Learning Outcomes

By exploring this project, you'll understand:
1. How to implement data structures from scratch
2. When to use each data structure
3. Real-time communication with WebSockets
4. Full-stack application architecture
5. Client-server communication patterns
6. Efficient data management strategies

## 🚀 Future Enhancements

Potential improvements:
- [ ] Message persistence with database
- [ ] Private messaging between users
- [ ] File/image sharing
- [ ] Message reactions and emojis
- [ ] User authentication and profiles
- [ ] Chat rooms/channels
- [ ] Message search functionality
- [ ] Admin controls and moderation

## 📄 License

This project is open source and available under the ISC License.

## 👨‍💻 Development

### Code Style
- Use ES6+ features
- Follow consistent indentation
- Add comments for complex logic
- Keep functions small and focused

### Adding New Features
1. Implement data structure operations in `/server/dataStructures/`
2. Update server logic in `/server/server.js`
3. Add frontend handling in `/client/app.js`
4. Update UI in `/client/index.html` and `/client/styles.css`

## 📞 Support

For questions or issues:
1. Check the console logs
2. Review the code comments
3. Test with the browser developer tools
4. Verify WebSocket connection in Network tab

---

**Built with ❤️ to demonstrate practical data structures usage**
