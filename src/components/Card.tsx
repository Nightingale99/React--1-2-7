import type { CardProps } from "../types/CardProps";

export default function Card({cardHeader, children}: CardProps) {
  return (
    <div className="card">
      <div className="card-header">{cardHeader}</div>
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}
