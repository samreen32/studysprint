import { Icon } from "./icons";

export function PaperScene() {
  return <div className="paper-scene" aria-label="Example flashcard: What’s the best way to remember something?">
    <div className="paper" /><div className="paper middle" />
    <div className="paper front">
      <div className="paper-tag"><span>A little food for thought</span><Icon name="cards" size={15} /></div>
      <p className="paper-question">What’s the best way to remember something?</p>
      <span className="paper-hint">Give your memory a little practice.<Icon name="turn" size={13} /></span>
    </div>
    <span className="scene-note">One card at a time.</span>
  </div>;
}
