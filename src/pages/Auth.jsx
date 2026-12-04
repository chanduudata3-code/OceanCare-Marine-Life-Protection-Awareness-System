import { useState } from 'react';
import { ArrowRight, Anchor, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import { useAuth } from '../context/AuthContext.jsx';

function ProfileForm({ mode }) {
  const isSignUp = mode === 'sign-up';
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) {
      setError('Please enter a name with at least two characters.');
      setNotice('');
      return;
    }

    const result = isSignUp ? signUp(cleanName) : signIn(cleanName);
    if (!result.ok) {
      setError(result.message);
      setNotice('');
      return;
    }

    setError('');
    setNotice(isSignUp ? 'Your local profile is ready. Welcome to OceanCare!' : 'You’re signed in on this browser.');
    navigate('/');
  }

  return (
    <>
      <PageIntro
        eyebrow={isSignUp ? 'Make yourself at home' : 'Welcome back'}
        title={isSignUp ? <>Join us in caring<br />for the <em>blue planet.</em></> : <>Good to see you<br /><em>again.</em></>}
        description={isSignUp
          ? 'Create a simple OceanCare profile so we can greet you by name as you explore.'
          : 'Enter the name you used for your local profile to continue your OceanCare visit.'}
      />
      <section className="profile-section">
        <div className="profile-card">
          <div className="profile-card-icon"><Anchor size={21} /></div>
          <span className="eyebrow">{isSignUp ? 'Create profile' : 'Sign in'}</span>
          <h2>{isSignUp ? 'Let’s get to know you.' : 'Welcome back to OceanCare.'}</h2>
          <p className="profile-card-copy">This browser-only demo uses your name as a local profile. It does not collect a password or verify identity.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor={`${mode}-name`}>Your name</label>
            <input
              id={`${mode}-name`}
              name="name"
              type="text"
              autoComplete="nickname"
              minLength="2"
              maxLength="50"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError('');
                setNotice('');
              }}
              placeholder="The name you’d like us to use"
            />
            {error && <p className="profile-message profile-error" role="alert">{error}</p>}
            {notice && <p className="profile-message profile-success" role="status"><Check size={16} />{notice}</p>}
            <button type="submit" className="button button-dark">
              {isSignUp ? 'Create my profile' : 'Sign in'} <ArrowRight size={16} />
            </button>
          </form>
          <p className="profile-switch">
            {isSignUp ? 'Already have a profile on this browser?' : 'New to OceanCare?'}{' '}
            <Link to={isSignUp ? '/sign-in' : '/sign-up'}>{isSignUp ? 'Sign in' : 'Create a profile'}</Link>
          </p>
          <p className="profile-storage"><span /> Your profile name stays in this browser’s local storage.</p>
        </div>
      </section>
    </>
  );
}

export function SignIn() {
  return <ProfileForm mode="sign-in" />;
}

export function SignUp() {
  return <ProfileForm mode="sign-up" />;
}
