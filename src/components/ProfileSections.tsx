import Card from "./Card";
// убрать из константы
import { sections } from "../data/sections.const";

// получать section в виде пропсов а не из константы
export default function ProfileSections() {
  return (
    <div className="main">
        {/* сделать проверку на isHidden у card (добавить в тип Card) */}
        {sections.map((card) => <Card cardHeader={card.title} key={card.title}>{card.content}</Card>)}
    </div>
  );
}
