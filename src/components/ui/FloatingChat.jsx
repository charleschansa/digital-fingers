import { useState } from 'react'

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`floating-widget ${isOpen ? 'open' : ''}`}>
      {/* Pop-up window */}
      <div className="floating-menu">
        <div className="floating-header">
          <h4>Chat with us</h4>
          <button className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close Chat">
            &times;
          </button>
        </div>
        <div className="floating-body">
          <p>Have a question or need a solution? Reach out directly.</p>
          <a
            href="https://wa.me/260765851974"
            target="_blank"
            rel="noreferrer"
            className="floating-link whatsapp"
          >
            <span className="icon">Chat</span>
            <div>
              <strong>WhatsApp</strong>
              <span>+260 765 851 974</span>
            </div>
          </a>
          <a
            href="mailto:digitalfingerszm@gmail.com"
            className="floating-link email"
          >
            <span className="icon">Mail</span>
            <div>
              <strong>Email</strong>
              <span>digitalfingerszm@gmail.com</span>
            </div>
          </a>
        </div>
      </div>

      {/* Trigger Button */}
      <button 
        className="floating-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Chat"
      >
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
    </div>
  )
}
