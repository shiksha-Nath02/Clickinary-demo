import React, { useState } from 'react';
import { 
  BookOpen, 
  MousePointer2, 
  Settings, 
  MessageSquare, 
  Terminal, 
  Puzzle, 
  Check, 
  Copy, 
  Github,
  Globe
} from 'lucide-react';

const customStyles = `
  .app-container { min-height: 100vh; background-color: #f9fafb; color: #111827; font-family: system-ui, -apple-system, sans-serif; }
  .app-container ::selection { background-color: #e9d5ff; color: #581c87; }
  
  .hero { background: linear-gradient(to bottom right, #7e22ce, #9333ea, #3730a3); color: white; padding: 5rem 1.5rem 8rem; text-align: center; }
  .hero-inner { max-width: 64rem; margin: 0 auto; }
  .hero-icon-wrapper { display: inline-flex; align-items: center; justify-content: center; padding: 0.75rem; background-color: rgba(255, 255, 255, 0.1); border-radius: 1rem; backdrop-filter: blur(4px); margin-bottom: 1.5rem; }
  .hero-icon { color: #e9d5ff; }
  .hero-title { font-size: 3rem; font-weight: 800; letter-spacing: -0.025em; margin-bottom: 1.5rem; line-height: 1.2; margin-top: 0; }
  .hero-subtitle { font-size: 1.25rem; font-weight: 500; color: #e9d5ff; margin-bottom: 2rem; max-width: 42rem; margin-left: auto; margin-right: auto; line-height: 1.625; }
  .hero-subtitle-break { display: none; }
  .hero-buttons { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; }
  
  .btn-primary { padding: 0.75rem 2rem; background-color: white; color: #7e22ce; font-weight: bold; border-radius: 9999px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; box-shadow: 0 10px 15px -3px rgba(88, 28, 135, 0.2); transition: background-color 0.2s; }
  .btn-primary:hover { background-color: #faf5ff; }
  .btn-secondary { padding: 0.75rem 2rem; background-color: rgba(107, 33, 168, 0.5); color: white; font-weight: bold; border-radius: 9999px; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; border: 1px solid rgba(168, 85, 247, 0.3); backdrop-filter: blur(4px); transition: background-color 0.2s; }
  .btn-secondary:hover { background-color: rgba(107, 33, 168, 1); }
  
  .video-section { max-width: 64rem; margin: -5rem auto 5rem; padding: 0 1.5rem; position: relative; z-index: 10; }
  .video-card { background: white; padding: 0.5rem; border-radius: 1.5rem; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); border: 1px solid #f3f4f6; }
  .video-wrapper { aspect-ratio: 16 / 9; background-color: #111827; border-radius: 1rem; overflow: hidden; position: relative; box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.06); }
  .video-frame { width: 100%; height: 100%; border: none; }
  
  .features-section { max-width: 64rem; margin: 0 auto; padding: 3rem 1.5rem; }
  .section-header { text-align: center; margin-bottom: 4rem; }
  .section-title { font-size: 1.875rem; font-weight: bold; margin-bottom: 1rem; color: #111827; margin-top: 0; }
  .section-subtitle { font-size: 1.125rem; color: #4b5563; max-width: 42rem; margin: 0 auto; line-height: 1.625; }
  
  .features-grid { display: grid; gap: 2rem; grid-template-columns: 1fr; }
  .feature-card { background: white; padding: 2rem; border-radius: 1rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); border: 1px solid #f3f4f6; transition: box-shadow 0.2s; }
  .feature-card:hover { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
  .feature-icon-wrapper { width: 3rem; height: 3rem; background-color: #f3e8ff; color: #9333ea; border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; }
  .feature-title { font-size: 1.25rem; font-weight: bold; margin-bottom: 0.75rem; margin-top: 0; }
  .feature-desc { color: #4b5563; line-height: 1.625; margin: 0; }
  
  .highlight-text-red { color: #dc2626; font-weight: 600; background-color: #fef2f2; padding: 0.15rem 0.35rem; border-radius: 0.25rem; }
  .code-inline { font-family: monospace; background-color: #e5e7eb; padding: 0.15rem 0.35rem; border-radius: 0.25rem; font-size: 0.875em; }
  
  .how-it-works-section { background-color: #faf5ff; padding: 5rem 0; margin-top: 3rem; border-top: 1px solid #f3e8ff; border-bottom: 1px solid #f3e8ff; }
  .how-it-works-container { max-width: 64rem; margin: 0 auto; padding: 0 1.5rem; }
  .steps-grid { display: grid; gap: 2rem; grid-template-columns: 1fr; }
  .step-card { position: relative; background: white; padding: 1.5rem; border-radius: 1rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); border: 1px solid rgba(243, 232, 255, 0.5); }
  .step-number { position: absolute; top: -1.25rem; left: -1.25rem; width: 2.5rem; height: 2.5rem; background-color: #9333ea; color: white; font-weight: bold; border-radius: 9999px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
  .step-icon { color: #c084fc; margin-bottom: 1rem; margin-top: 0.5rem; }
  .step-title { font-weight: bold; font-size: 1.125rem; margin-bottom: 0.5rem; margin-top: 0; }
  .step-desc { font-size: 0.875rem; color: #4b5563; margin: 0; line-height: 1.5;}
  
  .install-section { max-width: 56rem; margin: 0 auto; padding: 5rem 1.5rem; }
  .install-card { background: white; border-radius: 1.5rem; box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); border: 1px solid #e5e7eb; overflow: hidden; }
  .install-block { padding: 2rem; border-bottom: 1px solid #f3f4f6; }
  .install-block-alt { padding: 2rem; background-color: rgba(249, 250, 251, 0.5); }
  .install-title { font-size: 1.25rem; font-weight: bold; display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem; margin-top: 0; }
  .install-icon { color: #9333ea; }
  .install-desc { color: #4b5563; margin-bottom: 1rem; margin-top: 0; }
  
  .link { color: #9333ea; text-decoration: none; font-weight: 500; }
  .link:hover { text-decoration: underline; }
  
  .code-container { position: relative; background-color: #111827; color: #f3f4f6; border-radius: 0.75rem; padding: 1rem; font-family: monospace; font-size: 0.875rem; overflow-x: auto; margin-top: 1rem; }
  .copy-btn { position: absolute; top: 0.75rem; right: 0.75rem; padding: 0.5rem; background-color: #1f2937; border: none; border-radius: 0.5rem; cursor: pointer; transition: background-color 0.2s; display: flex; align-items: center; justify-content: center; }
  .copy-btn:hover { background-color: #374151; }
  .copy-icon-success { color: #4ade80; }
  .copy-icon-default { color: #9ca3af; }
  .pre-block { margin: 0; padding-right: 2.5rem; }
  
  .instruction-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1.5rem; }
  .instruction-item { display: flex; gap: 1rem; }
  .instruction-number { flex-shrink: 0; width: 2rem; height: 2rem; background-color: #f3e8ff; color: #7e22ce; font-weight: bold; border-radius: 9999px; display: flex; align-items: center; justify-content: center; }
  .instruction-text-container { display: flex; flex-direction: column; }
  .instruction-text { font-weight: 500; color: #111827; font-size: 1.125rem; margin: 0; }
  .instruction-subtext { color: #4b5563; margin-top: 0.25rem; margin-bottom: 0; line-height: 1.5;}
  
  .footer { background: white; border-top: 1px solid #e5e7eb; padding: 3rem 0; text-align: center; color: #4b5563; }
  .footer-logo { display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1rem; }
  .footer-logo-icon { color: #9333ea; }
  .footer-title { font-weight: bold; font-size: 1.25rem; color: #111827; }
  .footer-text { margin-bottom: 0.5rem; margin-top: 0; }
  .footer-subtext { font-size: 0.875rem; margin: 0; }

  /* Responsive Media Queries */
  @media (min-width: 640px) {
    .hero-buttons { flex-direction: row; }
    .steps-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 768px) {
    .hero-title { font-size: 4.5rem; }
    .hero-subtitle { font-size: 1.5rem; }
    .hero-subtitle-break { display: block; }
    .video-card { padding: 1rem; }
    .features-grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (min-width: 1024px) {
    .steps-grid { grid-template-columns: repeat(4, 1fr); }
  }
`;

export default function App() {
  const [copied, setCopied] = useState(false);

  const installCommands = `# Clone the repository
git clone https://github.com/shiksha-Nath02/Clickinary.git
cd Clickinary

# Install dependencies
npm install

# Create production build
npm run build`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(installCommands);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="app-container">
      <style>{customStyles}</style>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-inner">
          <div className="hero-icon-wrapper">
            <BookOpen size={40} className="hero-icon" />
          </div>
          <h1 className="hero-title">
            Clickinary
          </h1>
          <p className="hero-subtitle">
            A word meaning Chrome extension. <br className="hero-subtitle-break" />
            Learn new words instantly without ever leaving your tab.
          </p>
          <div className="hero-buttons">
            <a href="#installation" className="btn-primary">
              <Puzzle size={20} />
              Install Extension
            </a>
            <a href="https://github.com/shiksha-Nath02/Clickinary" target="_blank" rel="noreferrer" className="btn-secondary">
              <Github size={20} />
              View on GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Video Demonstration Section */}
      <section className="video-section">
        <div className="video-card">
          <div className="video-wrapper">
            <iframe 
              className="video-frame"
              src="https://www.youtube.com/embed/Vyo1wzW4xyI"
              title="Clickinary Demonstration" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">What does it do?</h2>
          <p className="section-subtitle">
            Clickinary seamlessly integrates into your browsing experience, providing instant definitions right where you need them.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <MousePointer2 size={24} />
            </div>
            <h3 className="feature-title">Simple Selection</h3>
            <p className="feature-desc">
              Simply select any word, right-click, and choose <strong>"Get Meaning"</strong> from the context menu. No copying and pasting into new tabs.
            </p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <MessageSquare size={24} />
            </div>
            <h3 className="feature-title">Inline Replacement</h3>
            <p className="feature-desc">
              The original word is elegantly replaced with its meaning in highlighted <span className="highlight-text-red">red text</span>. Keeps you focused on reading.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <Globe size={24} />
            </div>
            <h3 className="feature-title">Smart Fallbacks</h3>
            <p className="feature-desc">
              Powered by the Free Dictionary API. If a word is misspelled or not found, it neatly displays <code className="code-inline">!Meaning not found!</code>.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works Flow */}
      <section className="how-it-works-section">
        <div className="how-it-works-container">
          <div className="section-header" style={{marginBottom: '3rem'}}>
            <h2 className="section-title">How it Works</h2>
          </div>
          <div className="steps-grid">
            {[
              { step: 1, title: 'Context Menu', desc: 'Background script listens for right-clicks on selected words.', icon: MousePointer2 },
              { step: 2, title: 'Fetch Meaning', desc: 'Extension fetches data from the Free Dictionary API.', icon: Globe },
              { step: 3, title: 'Send Message', desc: 'Background script routes the meaning to the content script.', icon: MessageSquare },
              { step: 4, title: 'Display Meaning', desc: 'Content script injects the meaning directly onto the webpage.', icon: Settings },
            ].map((item) => (
              <div key={item.step} className="step-card">
                <div className="step-number">
                  {item.step}
                </div>
                <item.icon size={28} className="step-icon" />
                <h4 className="step-title">{item.title}</h4>
                <p className="step-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Installation Section */}
      <section id="installation" className="install-section">
        <div className="section-header" style={{marginBottom: '2.5rem'}}>
          <h2 className="section-title">Installation & Usage</h2>
        </div>
        
        <div className="install-card">
          
          {/* Prerequisites */}
          <div className="install-block">
            <h3 className="install-title">
              <Terminal className="install-icon" />
              1. Build Locally
            </h3>
            <p className="install-desc">
              Ensure you have <a href="https://nodejs.org/" className="link">Node.js</a> installed on your machine.
            </p>
            
            <div className="code-container">
              <button 
                onClick={copyToClipboard}
                className="copy-btn"
                title="Copy code"
              >
                {copied ? <Check size={16} className="copy-icon-success" /> : <Copy size={16} className="copy-icon-default" />}
              </button>
              <pre className="pre-block">
                <code>{installCommands}</code>
              </pre>
            </div>
          </div>

          {/* Chrome Setup */}
          <div className="install-block-alt">
            <h3 className="install-title">
              <Puzzle className="install-icon" />
              2. Load in Chrome
            </h3>
            
            <ol className="instruction-list">
              <li className="instruction-item">
                <div className="instruction-number">1</div>
                <div className="instruction-text-container">
                  <p className="instruction-text">Open Chrome Extensions</p>
                  <p className="instruction-subtext">Navigate to <code className="code-inline">chrome://extensions/</code> in your Chrome browser.</p>
                </div>
              </li>
              <li className="instruction-item">
                <div className="instruction-number">2</div>
                <div className="instruction-text-container">
                  <p className="instruction-text">Enable Developer Mode</p>
                  <p className="instruction-subtext">Toggle the <strong>Developer mode</strong> switch in the top right corner.</p>
                </div>
              </li>
              <li className="instruction-item">
                <div className="instruction-number">3</div>
                <div className="instruction-text-container">
                  <p className="instruction-text">Load the Extension</p>
                  <p className="instruction-subtext">Click the <strong>"Load unpacked"</strong> button and select the <code className="code-inline">build</code> folder you just created.</p>
                </div>
              </li>
              <li className="instruction-item">
                <div className="instruction-number">4</div>
                <div className="instruction-text-container">
                  <p className="instruction-text">Start Using!</p>
                  <p className="instruction-subtext">Open any website, select a word, right-click, and click <strong>Get Meaning</strong>.</p>
                </div>
              </li>
            </ol>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">
          <BookOpen size={24} className="footer-logo-icon" />
          <span className="footer-title">Clickinary</span>
        </div>
        <p className="footer-text">Built with JavaScript & the <a href="https://dictionaryapi.dev/" target="_blank" rel="noreferrer" className="link">Free Dictionary API</a>.</p>
        <p className="footer-subtext">© {new Date().getFullYear()} Clickinary. Open source Chrome Extension.</p>
      </footer>

    </div>
  );
}