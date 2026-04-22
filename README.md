# INTERNSHIP TASK REPORT: CONNECTIFY

**COMPANY**: CODTECH IT SOLUTIONS

| Field | Details |
| :--- | :--- |
| **Intern Name** | Prathamesh Nookraj Podala |
| **Intern ID** | CTIS5833 |
| **Domain** | Full Stack Web Development |
| **Duration** | 8 Weeks |

-----

## DESCRIPTION OF TASK PERFORMED

During my internship at **CODTECH IT SOLUTIONS**, I developed **Connectify**, a one-on-one real-time chat application designed for seamless, instant communication.

### **Tech Stack Utilized**

  * **Backend:** Node.js & Express.js (for server-side logic and route management).
  * **Real-Time Engine:** Socket.IO (enabling bidirectional, event-driven communication).
  * **Frontend:** HTML5, CSS3, and Vanilla JavaScript (for a responsive and dynamic UI).

### **Key Features & Functionality**

  * **Real-Time Messaging:** Leveraged WebSockets to ensure messages are delivered instantly without page refreshes.
  * **User Session Management:** \* Users register a unique username upon entry.
      * The server maps usernames to specific **Socket IDs** in-memory for precise message routing.
  * **One-on-One Communication:**
      * Implemented a recipient-specific messaging system.
      * Real-time "Online Status" verification before message delivery.
  * **Dynamic UI/UX:**
      * Used **DOM Manipulation** to append messages dynamically to the chat window.
      * Integrated a scrollable message area and alternating styles for sender/receiver clarity.
      * Designed a modern, clean interface with a consistent card layout and a horizontal navigation bar.
  * **Error Handling & Validation:** \* Developed alerts for offline recipients.
      * Implemented validation to prevent empty message submissions.

### **Technical Implementation**

  * **Event Listeners:** Programmed custom Socket.IO events such as `user_connected`, `message_sent`, and `user_disconnected`.
  * **State Management:** Maintained active connection states on the server to track user availability.
  * **Responsiveness:** Utilized CSS to ensure the application remains functional and visually appealing across various screen sizes.

-----

## OUTPUT OF THE TASK

### **User Login & Connection**
![Login Screen](login.png)

### **Real-Time Chat Interface**
![Chat Interface](chat.png)