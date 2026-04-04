'use client'

import { useState } from 'react'
import PageHeader from '@/components/PageHeader'
import AgentChat from '@/components/AgentChat'
import DocumentPreview from '@/components/DocumentPreview'
import styles from '@/app/agent.module.css'

export default function CitizenAgentPage() {
  const [currentStage, setCurrentStage] = useState('CASE TYPE')
  const [isTyping, setIsTyping] = useState(false)
  const [documentContent, setDocumentContent] = useState('')
  const [messages, setMessages] = useState([
    { 
      role: 'agent', 
      content: 'Hello. I am Vakeel.AI. To help construct your legal document, what is the nature of your matter?',
      options: ['Rent Dispute', 'Property Dispute', 'Consumer Complaint', 'Employment Issue', 'Family Matter', 'Other']
    }
  ])

  // Context stored during the interview
  const [context, setContext] = useState({
    caseType: '',
    situation: '',
    parties: '',
    timeline: '',
    sentimentAnalysis: null
  })

  const simulateTyping = (callback, delay = 800) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      callback()
    }, delay)
  }

  const handleSelectOption = (option) => {
    setMessages(prev => [...prev, { role: 'user', content: option }])
    
    if (currentStage === 'CASE TYPE') {
      const updatedContext = { ...context, caseType: option };
      setContext(updatedContext);
      setCurrentStage('SITUATION');
      fetchQuestion('SITUATION', updatedContext);
    } else if (currentStage === 'SITUATION') {
      const updatedContext = { ...context, situation: option };
      setContext(updatedContext);
      setCurrentStage('PARTIES');
      fetchQuestion('PARTIES', updatedContext);
    } else if (currentStage === 'PARTIES') {
      const updatedContext = { ...context, parties: option };
      setContext(updatedContext);
      setCurrentStage('TIMELINE');
      fetchQuestion('TIMELINE', updatedContext);
    } else if (currentStage === 'TIMELINE') {
      const updatedContext = { ...context, timeline: option };
      setContext(updatedContext);
      setCurrentStage('ANALYSIS');
      handleAnalysis(updatedContext);
    } else if (currentStage === 'ANALYSIS' && option.includes('Yes')) {
      setCurrentStage('GENERATION')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'Generating your legal document based on our analysis...',
          requiresInput: false
        }])
        generateDocument()
      }, 1000)
    } else if (currentStage === 'ANALYSIS' && option.includes('correct')) {
      setCurrentStage('SITUATION')
      simulateTyping(() => {
        setMessages(prev => [...prev, {
          role: 'agent',
          content: 'Please provide the additional details or corrections.',
          requiresInput: true
        }])
      })
    }
  }

  const fetchQuestion = async (stage, currentCtx) => {
    setIsTyping(true);
    try {
      const res = await fetch('/api/agent/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage, context: currentCtx })
      });
      const data = await res.json();
      setIsTyping(false);
      
      let options = [];
      if (stage === 'SITUATION') options = ['I am owed money', 'I am being evicted', 'I received a defective product'];
      if (stage === 'PARTIES') options = ['Landlord and Tenant', 'Company and Consumer', 'Employer and Employee'];
      if (stage === 'TIMELINE') options = ['Just happened today', 'Ongoing for a few weeks', 'More than a year ago'];

      setMessages(prev => [...prev, {
        role: 'agent',
        content: data.question,
        options: options,
        requiresInput: true
      }]);
    } catch (e) {
      setIsTyping(false);
    }
  }

  const handleSendMessage = async (text) => {
    setMessages(prev => [...prev, { role: 'user', content: text }])

    if (currentStage === 'SITUATION') {
      const updatedContext = { ...context, situation: text };
      setContext(updatedContext)
      setCurrentStage('PARTIES')
      fetchQuestion('PARTIES', updatedContext)
    } else if (currentStage === 'PARTIES') {
      const updatedContext = { ...context, parties: text };
      setContext(updatedContext)
      setCurrentStage('TIMELINE')
      fetchQuestion('TIMELINE', updatedContext)
    } else if (currentStage === 'TIMELINE') {
      const updatedContext = { ...context, timeline: text };
      setContext(updatedContext)
      setCurrentStage('ANALYSIS')
      handleAnalysis(updatedContext)
    }
  }

  const handleAnalysis = async (finalContext) => {
    setIsTyping(true)
    try {
      const res = await fetch('/api/agent/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalContext)
      })
      const data = await res.json()
      setIsTyping(false)
      
      setContext(prev => ({ ...prev, sentimentAnalysis: data }))
      setMessages(prev => [...prev, {
        role: 'agent',
        content: 'I have analyzed the details using my intelligence engine. Does this accurately reflect your situation?',
        analysis: `CASE ANALYSIS SUMMARY\n--------------------------\nNature:           ${finalContext.caseType || 'Dispute'}\nUrgency Level:    ${data.urgency}\nClient Tone:      ${data.clientTone}\nOpposition:       ${data.opposition}\nRecommended Tone: ${data.recommendedTone}\nNotice Type:      ${data.noticeType}`,
        options: ['Yes, proceed', 'Let me correct something']
      }])
    } catch (error) {
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'agent', content: 'An error occurred during analysis.', requiresInput: true }])
    }
  }

  const generateDocument = async () => {
    try {
      const res = await fetch('/api/agent/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(context)
      })
      
      if (!res.body) return
      
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let streamContent = ''

      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        
        const chunk = decoder.decode(value, { stream: true })
        // The API sends SSE format: data: "text"\n\n
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const text = JSON.parse(line.slice(6))
              streamContent += text
              setDocumentContent(streamContent)
            } catch (e) {
              // Ignore parse errors on incomplete chunks
            }
          }
        }
      }
      
      setMessages(prev => [...prev, {
        role: 'agent',
        content: 'Your draft is ready. You can review it, copy it, or download it as a PDF.'
      }])
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <>
      <PageHeader title="Legal Agent Workspace" />
      <div className={styles.container}>
        <AgentChat 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          onSelectOption={handleSelectOption}
          isTyping={isTyping}
          currentStage={currentStage}
        />
        <DocumentPreview documentContent={documentContent} />
      </div>
    </>
  )
}
