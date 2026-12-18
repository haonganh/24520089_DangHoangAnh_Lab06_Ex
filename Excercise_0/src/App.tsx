import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { AuthDialog } from './components/AuthDialog';
import { EvidenceDialog } from './components/EvidenceDialog';
import { StoriesStrip } from './components/StoriesStrip';
import { PostStream } from './components/PostStream';
import { useAuth } from './hooks/useAuth';
import { useSocialFeed } from './hooks/useSocialFeed';
import { getFirebaseAuth } from './lib/firebase';
import type { Post } from './types/post';
import './styles.css';
const initialPosts: Post[] = [];
export default function App() {
  const { posts } = useSocialFeed(initialPosts);
  const { user } = useAuth();
  const [evidenceOpen, setEvidenceOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  return <div className="app"><header className="topbar"><a className="brand" href="#main">✳ JUSTICE<span>FOR</span>HIMASS<span>TANVUU</span></a><nav aria-label="Main navigation"><a href="#stories-title">Incident log</a><a href="#stream-title">Evidence</a>{user ? <button type="button" onClick={() => { const auth = getFirebaseAuth(); if (auth) void signOut(auth); }}>Sign out</button> : <button type="button" onClick={() => setAuthOpen(true)}>Sign in</button>}</nav></header><main id="main"><div className="hero"><span className="eyebrow">COMMUNITY EVIDENCE NETWORK / SPRINT 01</span><h1>Every voice.<br/><span>Every piece of evidence.</span></h1><p>A transparent space to document incidents, preserve evidence, and keep the community informed.</p><button className="primary" type="button" onClick={() => setEvidenceOpen(true)}>Submit evidence ↗</button></div><div className="layout"><aside><StoriesStrip stories={[]} /><div className="panel note"><span className="eyebrow">ABOUT THIS FEED</span><h2>Evidence matters.</h2><p>Posts appear as they arrive. Review source material carefully before sharing it with others.</p></div></aside><PostStream posts={posts} /></div></main><footer>JUSTICE FOR HIMASS TANVUU • COMMUNITY EVIDENCE FEED</footer><EvidenceDialog open={evidenceOpen} onClose={() => setEvidenceOpen(false)} /><AuthDialog open={authOpen} onClose={() => setAuthOpen(false)} /></div>;
}
