const steps = [
  { name: 'Push', text: 'You push code to the main branch.' },
  { name: 'Test', text: 'GitHub Actions runs npm test.' },
  { name: 'Build', text: 'If tests pass, it runs npm run build.' },
  { name: 'Deploy', text: 'The new site goes live on GitHub Pages.' },
]

export default function App() {
  return (
    <main style={styles.page}>
      <p style={styles.kicker}>Learn CI/CD</p>
      <h1 style={styles.title}>One push. Four steps.</h1>
      <p style={styles.lead}>
        CI checks the code. CD publishes it. This page is what the pipeline ships.
      </p>
      <ol style={styles.list}>
        {steps.map((step, index) => (
          <li key={step.name} style={styles.card}>
            <span style={styles.index}>{index + 1}</span>
            <div>
              <strong>{step.name}</strong>
              <p style={styles.text}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}

const styles = {
  page: {
    maxWidth: 640,
    margin: '0 auto',
    padding: '48px 20px',
    background: '#f6f7fb',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
    color: '#14213d',
  },
  kicker: { margin: 0, letterSpacing: 1.5, fontSize: 12, color: '#5c6b80' },
  title: { margin: '8px 0 0', fontSize: 40 ,color:'red'},
  lead: { color: '#3d4c63', lineHeight: 1.5 },
  list: { listStyle: 'none', padding: 0, margin: '28px 0 0' },
  card: {
    display: 'flex',
    gap: 14,
    alignItems: 'flex-start',
    padding: '14px 0',
    borderTop: '1px solid #e4e8ef',
  },
  index: {
    width: 28,
    height: 28,
    borderRadius: 99,
    background: '#14213d',
    color: '#fff',
    display: 'grid',
    placeItems: 'center',
    fontSize: 13,
    flexShrink: 0,
  },
  text: { margin: '4px 0 0', color: '#3d4c63' },
}
