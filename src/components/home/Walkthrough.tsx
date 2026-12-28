import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';

const steps = [
  {name:'Learn', title:'Write your first function.', text:'Follow a Kotlin lesson, then change the example and run it in the playground.', path:'/learn?topic=functions',
    file:'Welcome.kt', lines:['fun welcome(name: String) =','    "Hello, $name!"','','fun main() {','    println(welcome("Pune"))','}'], result:'Hello, Pune!'},
  {name:'Build', title:'Give it a screen.', text:'Turn a function into an Android interface with Jetpack Compose. Start with a single line of text.', path:'/learn?topic=android-development',
    file:'Meetup.kt', lines:['import androidx.compose.runtime.Composable','import androidx.compose.material3.Text','','@Composable','fun Meetup() {','    Text("Kotlin Meetup · Pune, India")','}'],result:'Compose UI preview'},
  {name:'Share',title:'Take it to iOS.',text:'Write the logic once in a shared Kotlin module. Call the same function from Android and iOS.',path:'/learn?topic=kmp',
    file:'commonMain / Event.kt',lines:['data class Event(','    val title: String,','    val city: String',')','','fun Event.label() = "$title · $city"','','fun main() {','    println(Event("Kotlin Meetup", "Pune").label())','}'],result:'Kotlin Meetup · Pune'},
  {name:'Connect',title:'Bring your project to Pune.',text:'Show your work at a meetup, find a collaborator or ask a local developer to review your code.',path:'/join',
    file:'KUG Pune / community',lines:['I built my first Kotlin app.','Can someone review the UI?','I can help with Compose.','Want to demo it at a meetup?'],result:'Join the conversation →'}
];

export function Walkthrough(){
  const container = useRef<HTMLElement>(null);
  const [index,setIndex] = useState(0);
  const [runs,replay] = useState(() => steps.map(() => 0));
  useEffect(()=>{
    const node = container.current!;
    const update = ()=>{
      const {top,height}=node.getBoundingClientRect();
      if(height > innerHeight) setIndex(Math.max(0,Math.min(3,Math.round(-top*3/(height-innerHeight)))));
    };
    update();
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
  },[]);
  return <section className="journey" ref={container} aria-label="Explore KUG Pune">
    <div className="pinned">
      {steps.map((step,i)=><article key={step.name} className={i===index?'show-step':''}>
        <div className="step-text">
          <small>0{i+1}　{step.name}</small>
          <h2><Link to={step.path}>{step.title}</Link></h2>
          <p>{step.text}</p>
        </div>
        <div className={'demo demo-'+i}>
          <div className="glass-editor">
            <div className="editor-head"><span>{step.file}</span>
              <button onClick={()=>replay(runs.map((run,j)=>j===i ? run+1 : run))}>replay <RotateCcw size={12}/></button>
            </div>
            <div key={runs[i]} className={i===3?'messages':'snippet'}>
              {step.lines.map((line,n)=><div key={n} style={{animationDelay:n*.32+'s'}}>
                {i!==3 && <small>{n+1}</small>}{line}
              </div>)}
              <Link to={step.path} style={{animationDelay:step.lines.length*.32+'s'}}>{step.result}</Link>
            </div>
          </div>
        </div>
      </article>)}
    </div>
  </section>;
}
