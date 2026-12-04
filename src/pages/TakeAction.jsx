import { useState } from 'react';
import { ArrowRight, Check, Fish, HandHeart, Heart, Leaf, Recycle, Send, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

const actions = [
  { icon: Recycle, number: '01', title: 'Use less single-use plastic', text: 'Carry a reusable bag, cup, or bottle when it works for you. The most useful swap is one you can keep up.' },
  { icon: Leaf, number: '02', title: 'Keep waste out of waterways', text: 'Secure rubbish and recycling, sort waste according to local guidance, and never leave litter behind.' },
  { icon: Fish, number: '03', title: 'Choose seafood thoughtfully', text: 'Use trusted local seafood guides. Ask where seafood came from and how it was caught or farmed.' },
  { icon: Zap, number: '04', title: 'Save energy where you can', text: 'Small steps like switching off unused lights and choosing efficient options can help reduce emissions.' },
  { icon: Users, number: '05', title: 'Join a local cleanup', text: 'Take part with an established group, follow safety guidance, and record what you collect if organizers ask.' },
  { icon: HandHeart, number: '06', title: 'Care for local water', text: 'Learn about nearby rivers, wetlands, beaches, and lakes. Report pollution through the right local service.' },
  { icon: Heart, number: '07', title: 'Share what you learn', text: 'Talk about the ocean with friends, family, and your community. Share useful information from reliable sources.' },
];

function FeedbackForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [confirmation, setConfirmation] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const feedback = {
      name: name.trim() || 'Ocean friend',
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };
    const stored = JSON.parse(window.localStorage.getItem('oceancare-feedback') || '[]');
    if (!Array.isArray(stored)) {
      throw new Error('Saved feedback data is not in the expected format.');
    }
    window.localStorage.setItem('oceancare-feedback', JSON.stringify([...stored, feedback]));
    setConfirmation('Thank you for sharing your thoughts. Your feedback has been saved on this device.');
    setName('');
    setMessage('');
  }

  return (
    <section className="feedback-section" id="feedback">
      <div className="feedback-inner">
        <div className="feedback-copy">
          <span className="eyebrow">A note from you</span>
          <h2>Help us make<br />OceanCare better.</h2>
          <p>What would you like to learn about next? Share an idea, a suggestion, or simply tell us what stayed with you.</p>
          <div className="feedback-privacy"><span className="privacy-dot" /> Your feedback is saved only in this browser.</div>
        </div>
        <form className="feedback-form" onSubmit={handleSubmit}>
          <label htmlFor="feedback-name">Your name <span>(optional)</span></label>
          <input id="feedback-name" name="name" type="text" maxLength="80" placeholder="How should we address you?" value={name} onChange={(event) => setName(event.target.value)} />
          <label htmlFor="feedback-message">Your thoughts</label>
          <textarea id="feedback-message" name="message" rows="4" maxLength="1200" minLength="3" required placeholder="A topic you’re curious about, an idea, or anything else…" value={message} onChange={(event) => setMessage(event.target.value)} />
          <div className="feedback-submit-row">
            <button type="submit" className="button button-teal">Send feedback <Send size={15} /></button>
            <span>{message.length}/1200</span>
          </div>
          {confirmation && <p className="form-confirmation" role="status"><Check size={17} />{confirmation}</p>}
        </form>
      </div>
    </section>
  );
}

export default function TakeAction() {
  const [pledge, setPledge] = useState(false);

  return (
    <>
      <PageIntro eyebrow="Care can become a habit" title={<>Small choices.<br /><em>Meaningful currents.</em></>} description="You don’t have to live by the sea to care for it. Here are thoughtful, practical ways to help protect marine life and the waters we share." image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=85" imageAlt="A view of a clear blue coastline" />
      <section className="action-intro content-wrap">
        <SectionHeading eyebrow="A practical place to begin" title="Pick a step that fits your life." description="There is no single perfect action. Consistent, community-minded steps add up—and systemic solutions matter too." />
        <div className="action-grid">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <article className="action-card" key={action.number}>
                <div className="action-card-head"><span>{action.number}</span><Icon size={20} /></div>
                <h3>{action.title}</h3>
                <p>{action.text}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="pledge-section">
        <div className="pledge-inner">
          <div className="pledge-symbol"><HandHeart size={30} strokeWidth={1.5} /></div>
          <span className="eyebrow">A promise to the blue</span>
          <h2>My ocean care pledge</h2>
          <p>I’ll choose one thoughtful action I can sustain, learn from trusted sources, and encourage care for the waters and wildlife around me.</p>
          <button type="button" className={`button ${pledge ? 'button-pledged' : 'button-light'}`} onClick={() => setPledge(!pledge)}>
            {pledge ? <><Check size={17} /> Pledge made — thank you</> : <>I’ll take the pledge <ArrowRight size={17} /></>}
          </button>
          {pledge && <span className="pledge-thanks" role="status">Your commitment is a great place to start. Choose one action above today.</span>}
        </div>
      </section>
      <FeedbackForm />
      <section className="action-next content-wrap">
        <div><span className="eyebrow">Ready to keep exploring?</span><h2>Knowledge gives action its direction.</h2></div>
        <Link className="button button-dark" to="/quiz">Try the ocean quiz <ArrowRight size={17} /></Link>
      </section>
    </>
  );
}
