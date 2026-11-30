import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const command = 'git clone https://github.com/darbotlabs/darbot-copilot-vscode.git';
  async function copy() { try { await navigator.clipboard.writeText(command); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }
  return <Layout title="Your code. Your workshop." description="Darbot SWE documentation, engineering wiki, agent cards and presentation. An open coding companion inside Visual Studio Code.">
    <main className="home">
      <section className="hero-grid container">
        <div className="hero-copy"><div className="eyebrow">DARBOTLABS / OPEN ENGINEERING</div><h1>Your code.<br/>Your <span className="gradient-text">workshop.</span></h1><p className="hero-lead">Meet Darbot SWE. A coding companion inside VS Code, with the source, tools, and engineering notes open for you to explore.</p><div className="cta-row"><Link className="button button--primary button--lg" to="/docs/getting-started">Start building</Link><Link className="button button--secondary button--outline button--lg" to="/present">Take the tour</Link></div><div className="hero-meta">VS Code extension <span>·</span> TypeScript + prompt-tsx <span>·</span> MIT licensed</div></div>
        <div className="hero-art"><div className="orb"/><img className="hero-logo" src={useBaseUrl('/img/darbot.png')} alt="Darbot, a neon magenta and cyan ghost with a visor and lightning bolt"/><div className="art-label"><span>DARBOT SWE</span><span>Built to be understood.</span></div></div>
      </section>
      <div className="manifesto container"><span>EXPLORE. BUILD. REVIEW.</span><p>Keep the conversation close to your code.<br/>Keep the evidence close to the result.</p><Link to="/docs/status">Read the current validation status</Link></div>
      <section className="container section-pad"><div className="section-heading"><div><div className="eyebrow">CHOOSE YOUR NEXT STEP</div><h2>One project. Four ways in.</h2></div><p>From a first install to the internals of a tool call.</p></div><div className="destination-grid">
        {[['01','Documentation','Install, configure, and work through real coding tasks.','/docs/intro','Read the docs'],['02','Engineering wiki','Trace the architecture, build pipeline, and decisions behind the extension.','/wiki/overview','Explore the wiki'],['03','Agent cards','Find the right capability, its inputs, and the limits you should know.','/agents','Browse the cards'],['04','Presentation mode','Walk a team through the product with slides and speaker notes.','/present','Start presenting']].map(([n,title,body,to,label])=><article className="destination" key={title}><span className="section-index">{n}</span><h3>{title}</h3><p>{body}</p><Link to={to}>{label}</Link></article>)}
      </div></section>
      <section className="container workflow-section"><div><div className="eyebrow">A REVIEWABLE WORKFLOW</div><h2>Ask a question.<br/>Make a change.<br/><span className="gradient-text">Check the result.</span></h2><p>Use context from your editor, choose the tools for the task, and inspect the proposed changes. Darbot SWE connects the conversation to the workspace.</p><Link to="/docs/workflows">See the workflow guide</Link></div><div className="session-card"><div className="session-bar"><img src={useBaseUrl('/img/darbot.png')} alt=""/> WORKFLOW EXAMPLE <span>Illustrative</span></div><div className="session-message"><small>YOU</small><p>Explain this module before changing it. Then make the smallest fix and run its tests.</p></div><ol className="session-steps"><li><b>Understand</b><span>Read the relevant files and constraints.</span></li><li><b>Propose</b><span>Show a focused, reviewable change.</span></li><li><b>Validate</b><span>Report what ran, what passed, and what remains.</span></li></ol><div className="session-bottom">Your review closes the loop.</div></div></section>
      <section className="container section-pad"><div className="source-panel"><div><div className="eyebrow">START FROM THE SOURCE</div><h2>A workshop you can open.</h2><p>Clone the repository or install a packaged preview. Hosted AI features require model access; the build and offline tests do not.</p></div><div className="clone-box"><code>{command}</code><button onClick={copy} className="button button--secondary">{copied?'Copied':'Copy command'}</button><span role="status">{copyError?'Select and copy the command above.':copied?'Clone command copied.':''}</span><Link to="/docs/development">Build instructions and prerequisites</Link></div></div></section>
    </main>
  </Layout>;
}
