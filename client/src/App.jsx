import ItemList from './components/ItemList'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="masthead">
        <a className="brand-lockup" href="/" aria-label="Campus Lost and Found home">
          <span className="brand-mark" aria-hidden="true">LF</span>
          <span className="brand-name">
            <span>Campus</span>
            <strong>Lost &amp; Found</strong>
          </span>
        </a>
        <p className="masthead-note"><span className="live-dot" /> Student community board</p>
      </header>

      <main className="page-main">
        <section className="intro-banner" aria-labelledby="page-title">
          <div className="intro-copy">
            <p className="eyebrow">A LITTLE HELP GOES A LONG WAY</p>
            <h1 id="page-title">Found something?<br /><em>Help it get home.</em></h1>
            <p className="intro-description">
              Browse recent lost and found reports from around campus.
            </p>
          </div>
          <div className="intro-stamp" aria-hidden="true">
            <span>THE CAMPUS</span>
            <strong>LF</strong>
            <span>NOTICE BOARD</span>
          </div>
        </section>

        <ItemList />
      </main>

      <footer className="page-footer">
        <span>Campus Lost &amp; Found</span>
        <span>Look out for one another.</span>
      </footer>
    </div>
  )
}

export default App