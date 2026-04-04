import { useRef } from 'react'
import styles from '@/app/agent.module.css'

export default function DocumentPreview({ documentContent }) {
  const contentRef = useRef()

  const handleCopy = () => {
    navigator.clipboard.writeText(documentContent)
    alert('Document copied to clipboard!')
  }

  const handleDownloadPdf = async () => {
    if (!documentContent) return;
    
    // Dynamically import to prevent Next.js SSR window errors
    const html2pdf = (await import('html2pdf.js')).default;
    
    const element = contentRef.current;
    
    const opt = {
      margin:       1,
      filename:     'Vakeel.AI_Legal_Document.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  }

  return (
    <div className={styles.rightPanel}>
      <div className={styles.docPreview}>
        <div className={styles.docHeader}>
          <span className="label-mono-sm">DRAFT LEGAL NOTICE</span>
          <div className={styles.docActions}>
            <button className="btn--ghost btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }} onClick={handleCopy}>COPY</button>
            <button className="btn--ghost btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }} onClick={handleDownloadPdf}>DOWNLOAD PDF</button>
            <button className="btn--primary btn--sm" style={{ padding: '6px 12px', fontSize: '11px' }}>EDIT</button>
          </div>
        </div>
        
        <div className={styles.docContent} ref={contentRef} style={{ whiteSpace: 'pre-wrap' }}>
          {documentContent ? (
            documentContent
          ) : (
             <div className={styles.emptyDoc}>
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
               </svg>
               <p>Your drafted document will appear here dynamically as the agent generates it.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  )
}
