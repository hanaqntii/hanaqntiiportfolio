
type Props = {
  name: string;       // مثلا "search" یا "close"
  size?: number;      // px
  weight?: number;    // 100..700
  fill?: 0 | 1;       // 0 outline, 1 filled
  className?: string;
};

export default function Icon({ name, size = 24, weight = 400, fill = 0, className = "" }: Props) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
      }}
      aria-hidden
    >
      {name}
    </span>
  );
}