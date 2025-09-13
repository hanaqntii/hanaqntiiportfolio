
type Props = {
  name: string;      
  size?: number;      
  weight?: number;    
  fill?: 0 | 1;      
  className?: string;
};

export default function Icon({ name, size = 24, weight = 400, fill = 0, className = "" }: Props) {
  return (
   <span
  className={`material-symbols-outlined var(--font-icons) ${className}`}
  style={{ fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`, fontSize: size }}>
      {name}
    </span>
  );
}