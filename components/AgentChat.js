import { useState, useRef, useEffect } from 'react'
import styles from '@/app/agent.module.css'

export default function AgentChat({ messages, onSendMessage, onSelectOption, isTyping, currentStage }) {
  const [inputText, setInputText] = useState('')
  const chatEndRef = useRef(null)

  const stages = [
    'CASE TYPE',
    'SITUATION',
    'PARTIES',
    'TIMELINE',
    'ANALYSIS',
    'GENERATION'
  ]

  const currentStageIndex = stages.indexOf(currentStage)

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return
    onSendMessage(inputText)
    setInputText('')
  }

  return (
    <div className={styles.leftPanel}>
      <div className={styles.stageBar}>
        {stages.map((stage, idx) => (
          <span 
            key={stage} 
            className={styles.stageIndicator}
            data-active={idx === currentStageIndex}
            data-completed={idx < currentStageIndex}
          >
            {stage}
          </span>
        ))}
      </div>

      <div className={styles.chatArea}>
        {messages.map((msg, idx) => {
          if (msg.role === 'agent') {
            return (
              <div key={idx} className={styles.agentMessage}>
                <div className={styles.agentLabel}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
                    <path d="M12 12 2.1 7.1"></path>
                    <path d="M12 12l9.9 4.9"></path>
                  </svg>
                  <span className="label-mono-sm">VAKEEL.AI</span>
                </div>
                
                {msg.analysis && (
                  <div className={styles.analysisBlock}>
                    {msg.analysis}
                  </div>
                )}
                
                <div className={styles.messageText}>{msg.content}</div>

                {msg.options && (
                  <div className={styles.optionsRow}>
                    {msg.options.map((opt) => (
                      <button 
                        key={opt}
                        className="btn--pill-option"
                        onClick={() => onSelectOption(opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          }

          return (
            <div key={idx} className={styles.userMessage}>
              {msg.content}
            </div>
          )
        })}

        {isTyping && (
          <div className={styles.agentMessage}>
            <div className={styles.agentLabel}>
              <span className="label-mono-sm">VAKEEL.AI</span>
            </div>
            <div className={styles.messageText}>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
              <span className="typing-dot"></span>
            </div>
          </div>
        )}

        {messages.length > 0 && messages[messages.length - 1].requiresInput && !isTyping && (
          <form onSubmit={handleSubmit} className={styles.chatForm}>
            <textarea 
              className="input" 
              placeholder="Describe the situation..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={3}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
            />
            <button type="submit" className={`btn btn--primary btn--sm ${styles.chatSubmit}`}>
              Send Reply
            </button>
          </form>
        )}
        <div ref={chatEndRef} />
      </div>
    </div>
  )
}
