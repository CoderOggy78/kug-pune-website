import { SECRET_SANTA_HACKATHON as event } from '../data/events';

export function SecretSantaHackathon() {
  return (
    <article id="secret-santa-hackathon" className="past-event scroll-mt-24">
      <div>
        <span className="past-event-status">Concluded · Hackathon</span>
        <h3>{event.title}</h3>
        <p>{event.date}</p>
        <small>{event.organizers}</small>
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-semibold">Judging and rewards</summary>
          <p>{event.judging}</p>
          <p>Team size was {event.teamSize}.</p>
          {event.rewards.map(group => (
            <div key={group.audience} className="mt-3 text-sm">
              <h4 className="font-semibold">Rewards for {group.audience.toLowerCase()}</h4>
              <ul className="mt-1 list-disc pl-5">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </details>
      </div>
    </article>
  );
}
