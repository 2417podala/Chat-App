const socket = io();

// Elements
const usernameInput = document.getElementById('username');
const registerBtn = document.getElementById('registerBtn');
const recipientInput = document.getElementById('recipient');
const inputMessage = document.getElementById('inputMessage');
const sendMessageBtn = document.getElementById('sendMessageBtn');
const messagesList = document.getElementById('messages');
const registerContainer = document.getElementById('register-container');
const chatContainer = document.getElementById('chat-container');
const userStatus = document.getElementById('user-status');
const currentUserDisplay = document.getElementById('current-user-display');

// Register user
registerBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if (username) {
    socket.emit('register', username); // Notify the server
    registerContainer.classList.add('hidden');
    chatContainer.classList.remove('hidden');
    
    // Update navbar status
    userStatus.classList.remove('hidden');
    currentUserDisplay.textContent = username;
  }
});

// Send private message
sendMessageBtn.addEventListener('click', () => {
  const recipient = recipientInput.value.trim();
  const message = inputMessage.value.trim();
  if (recipient && message) {
    socket.emit('private message', { to: recipient, message });
    displayMessage(message, true, recipient); // Pass 'true' for 'mine'
    inputMessage.value = ''; // Clear input field
  }
});

// Receive private message
socket.on('private message', ({ from, message }) => {
  displayMessage(message, false, from); // Pass 'false' for 'theirs'
});

// Display messages
function displayMessage(msg, isMine, user) {
  // Remove empty state if it exists
  const emptyState = messagesList.querySelector('.empty-state');
  if (emptyState) emptyState.remove();

  const wrapper = document.createElement('div');
  wrapper.className = `message-wrapper ${isMine ? 'mine' : 'theirs'}`;

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = msg;

  const meta = document.createElement('div');
  meta.className = 'msg-meta';
  meta.textContent = isMine ? `To ${user}` : `From ${user}`;

  wrapper.appendChild(bubble);
  wrapper.appendChild(meta);
  messagesList.appendChild(wrapper);

  // Auto-scroll to bottom
  messagesList.scrollTop = messagesList.scrollHeight;
}

// Handle errors
socket.on('error', (errorMessage) => {
  alert(errorMessage);
});
