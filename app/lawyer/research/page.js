import PageHeader from '@/components/PageHeader'

export default function LawyerResearchPage() {
  return (
    <>
      <PageHeader title="Case Law Research" breadcrumb="Research" />
      <div className="card" style={{ marginTop: 'var(--space-6)', textAlign: 'center', padding: 'var(--space-12)' }}>
        <h3 className="heading-section">Semantic Search Database</h3>
        <p className="body-lg" style={{ marginTop: 'var(--space-4)' }}>Connect this view to the Pinecone vector database matching the citizen search portal.</p>
      </div>
    </>
  )
}
