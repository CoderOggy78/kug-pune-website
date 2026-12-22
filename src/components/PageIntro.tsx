import { ReactNode } from 'react';
import { BookOpen, Braces, CalendarDays, CodeXml, Layers, MessagesSquare, Users } from 'lucide-react';
import { CORE_TEAM } from '../data/team';
import { KCD_PUNE } from '../data/community';
import { Tile } from './home/PuneHero';

const styles = {
  about: { icon: Users, mark:'Pune', left:'jet', right:'fold', pattern:0 },
  learn: { icon: Braces, mark:'fun()', left:'code', right:'grid', pattern:1 },
  resources: { icon: BookOpen, mark:'.kt', left:'grid', right:'jet', pattern:2 },
  events: { icon: CalendarDays, mark:'KCD', left:'ticket', right:'fold', pattern:3 },
  team: { icon: CodeXml, mark:'KUG', left:'portrait', right:'portrait', pattern:4 },
  join: { icon: MessagesSquare, mark:'Hi!', left:'portrait', right:'code', pattern:5 }
};

type Page = keyof typeof styles;

export function PageIntro({page, title, children}: {page:Page; title:string; children:ReactNode}){
  const {icon:Icon, mark, left, right, pattern} = styles[page];
  const columns = [
    ['wave','fold','wave'], [left,'wave','kotlin'], ['art','symbol'],
    ['kotlin','art'], ['wave',right,'wave'], ['symbol','wave','fold']
  ];
  function cell(kind:string, index:number) {
    const seed = pattern*30+index+100;
    switch(kind){
      case 'portrait': return <div className="mosaic-cell" key={index}><img src={CORE_TEAM[index%CORE_TEAM.length].photo} alt=""/></div>;
      case 'ticket': return <div className="mosaic-cell date-stamp" key={index}><span>FEB</span>13</div>;
      case 'symbol': return <div className="mosaic-cell symbol" key={index}><Icon/><small>{mark}</small></div>;
      case 'art': return <div className={`mosaic-cell art print-${pattern}`} key={index}><i/><i/><i/></div>;
      default: return <Tile key={index} kind={kind} seed={seed}/>;
    }
  }
  return <div className={'page-intro intro-'+page}>
    <div className="wings" aria-hidden="true">
      {columns.map((items,i)=><div key={i}>{items.map((kind,j)=>cell(kind,i*3+j))}</div>)}
    </div>
    <div className="strip" aria-hidden="true">{[left,'wave','symbol','art',right].map((kind,i)=>cell(kind,i+19))}</div>
    <h1>{title}</h1>
    <p>{children}</p>
  </div>;
}

const marks = [Braces, CodeXml, Layers, BookOpen, MessagesSquare, CalendarDays];
export function Cover({variant, label}: {variant:number; label?:string}){
  const Icon = marks[variant%marks.length];
  return <div className={'cover print-'+variant%6} aria-hidden="true">
    <div className="folds"/>
    <div className="cover-badge">{label || <Icon size={24}/>}</div>
  </div>;
}

export function EventStamp(){
  return <div className="ticket-strip" aria-hidden="true">
    <span>✳　KUG PUNE</span><span>{KCD_PUNE.discount}</span><i/>
  </div>;
}
