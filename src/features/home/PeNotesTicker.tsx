import type {PeNote} from '../../data/types';
export function PeNotesTicker({notes}:{notes:PeNote[]}){if(!notes.length)return null;return <section className="dashboard-block pe-notes"><h2>PE notes · selected week</h2>{notes.map(n=><p key={n.id}>{n.text.replace(/\bNotes:\s*/i,'')}</p>)}</section>}
