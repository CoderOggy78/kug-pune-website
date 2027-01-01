import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { COMMUNITY_INFO } from '../data/community';
import { CORE_TEAM } from '../data/team';
import { PuneHero } from '../components/home/PuneHero';
import { Walkthrough } from '../components/home/Walkthrough';
import { Conference } from '../components/Conference';
import { CodeToContest } from '../components/CodeToContest';

const topics = [
  ['Kotlin basics','fun', '/learn?topic=fundamentals'],
  ['Android apps','@Composable','/learn?topic=android-development'],
  ['Multiplatform','KMP','/learn?topic=kmp'],
  ['Coroutines & Flow','suspend','/learn?topic=coroutines'],
  ['Competitive programming','O(log n)','/learn?topic=collections'],
  ['Server-side Kotlin','Ktor','/resources']
];

function Gallery(){
  return <section className="gallery">
    <h2>What will you build?</h2>
    <div className="topic-grid">
      {topics.map(([name,tag,path],i)=><Link key={name} to={path}>
        <div className={'print print-'+i}>
          <svg viewBox="0 0 660 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {Array.from({length:46},(_,n)=>{
              const offset = n*10;
              switch(i){
                case 0:return <path key={n} d={`M${200+offset} -10l-190 185 190 185`}/>;
                case 1:return <rect key={n} x="220" y="60" width="220" height="230" rx="52" transform={`rotate(${n*3} 330 175) translate(0 ${n*1.3})`}/>;
                case 2:return <path key={n} d={`M330 ${-180+offset}l200 110-200 110-200-110Z`}/>;
                case 3:return <path key={n} d={`M-10 ${offset}Q160 -90 330 ${170+n*2}T690 ${offset-180}`}/>;
                case 4:return <ellipse key={n} cx="330" cy="175" rx={80+4*n} ry="105" transform={`rotate(${n*4} 330 175)`}/>;
                default:return <circle key={n} cx={260+n*3} cy={185-n} r={n*4}/>;
              }
            })}
          </svg>
          <div className="frost"><i className="k-mark"/><p>{COMMUNITY_INFO.focusAreas[i].description}</p>Explore <ArrowUpRight size={16}/></div>
        </div>
        <div className="caption">{name}<small>{tag}</small></div>
      </Link>)}
    </div>
  </section>;
}

const paths = [
  ['First steps','Kotlin basics','Functions','Null safety','Collections'],
  ['Android','Compose','State & UI','Coroutines','Flow'],
];
const destinations = [['fundamentals','functions','null-safety','collections'],['android-development','android-development','coroutines','concurrency-flow']];

function Roadmap(){
  const [choice,select] = useState(0);
  return <section className="roadmap">
    <h2>Choose a Kotlin learning path</h2>
    <div className="nav-switch">{paths.map(([name],i)=>
      <button key={name} aria-pressed={choice===i} className={choice===i?'active':''} onClick={()=>select(i)}>{name}</button>
    )}</div>
    <div className="pipeline" key={choice}>
      {paths[choice].slice(1).map((label,i)=>
        <Link key={label} style={{animationDelay:i*.35+'s'}} to={'/learn?topic='+destinations[choice][i]}>
          <small>0{i+1}</small>{label}
        </Link>)}
    </div>
  </section>;
}

const questions = [
  ['Who can join KUG Pune?', 'Students, professional developers and anyone curious about Kotlin can join. You can start without prior Kotlin experience.'],
  ['Does it cost anything to join?', 'Community membership is free. Partner conferences may sell tickets separately.'],
  ['Where should I start learning Kotlin?', 'Open Learn and choose Kotlin Fundamentals. Each lesson includes sample code and an exercise.'],
  ['Is Kotlin only for Android?', 'You can also build server applications, share code with iOS, or write desktop and web apps with Kotlin.'],
  ['How do I find the next meetup?', 'Check Events for upcoming collaborations and join our WhatsApp group for local announcements.'],
  ['Can I give a talk or run a workshop?', 'Yes. Share a topic and a short outline with the organizers through the Join page.'],
];

export function HomePage(){
  return <div className="landing">
    <PuneHero/>
    <Walkthrough/>
    <div className="home-sections">
      <section>
        <h2>Community spotlight</h2>
        <div className="mt-8">
          <CodeToContest spotlight />
        </div>
        <Conference/>
        <Link className="more" to="/events">All events and collaborations ↗</Link>
      </section>
      <Gallery/>
      <Roadmap/>
      <section className="network">
        <h2>Our community</h2>
        <Link to="/team" className="team-link">
          {CORE_TEAM.filter(person=>person.isOrganizer && person.photo).map(person=>
            <img key={person.id} src={person.photo} alt={person.name} loading="lazy"/>)}
          Meet the team ↗
        </Link>
        <div className="supporters">{COMMUNITY_INFO.backedBy.map(b=>
          <a href={b.url} key={b.id} title={b.name}><img loading="lazy" src={b.logo} alt={b.name}/></a>)}</div>
      </section>
      <section className="questions">
        <h2>FAQs</h2>
        {questions.map(([title,body])=><details key={title}><summary>{title}<Plus size={19}/></summary><p>{body}</p></details>)}
      </section>
    </div>
  </div>;
}
