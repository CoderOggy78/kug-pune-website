import { CommunityLogo } from '../common/CommunityLogo';
import { Link } from 'react-router-dom';
import { COMMUNITY_INFO, KCD_PUNE } from '../../data/community';
import { Mosaic } from '../home/PuneHero';

const {links} = COMMUNITY_INFO;

export function Footer(){
  return <footer className="closing">
    <Mosaic/>
    <Link className="signature" to="/">
      <CommunityLogo/>
      <span className="signature-type">
        <span>Kotlin User Group Pune</span>
        <code aria-hidden="true">val community = "Pune"</code>
      </span>
    </Link>
    <div className="closing-card">
      <div><h3>Community</h3>
        <Link to="/about">About us</Link>
        <Link to="/team">Team</Link>
        <Link to="/events">Events</Link>
        <Link to="/join">Join us</Link>
      </div>
      <div><h3>Explore</h3>
        <Link to="/learn">Learn Kotlin</Link>
        <Link to="/resources">Resources</Link>
        <a href={KCD_PUNE.url}>KCD Pune ↗</a>
        <a href={links.github}>GitHub ↗</a>
      </div>
      <div><h3>Connect</h3>
        <a href={links.whatsapp}>WhatsApp ↗</a>
        <a href={links.linkedin}>LinkedIn ↗</a>
        <a href={links.instagram}>Instagram ↗</a>
        <a href={'mailto:'+links.email}>Email us ↗</a>
      </div>
      <small>© {new Date().getFullYear()} Kotlin User Group Pune</small>
    </div>
  </footer>;
}
