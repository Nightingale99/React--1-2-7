import Card from "./Card";
import { sections } from "../data/sections.const";

export default function ProfileSections() {
  return (
    <div className="main">
        {sections.map((card) => <Card cardHeader={card.title} key={card.title}>{card.content}</Card>)}
    </div>
  );
}
