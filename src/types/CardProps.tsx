// вынести в компонент использующий этот тип пропсов (Card.tsx)
export type CardProps = {
  cardHeader: string;
  children: React.ReactNode;
};
