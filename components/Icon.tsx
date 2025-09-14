"use client";

type Props = {
  name: string;
  size?: number;
  weight?: number; // 100..700
  fill?: 0 | 1;
  className?: string;
};

export default function Icon({
  name,
  size = 24,
  weight = 400,
  fill = 0,
  className = "",
}: Props) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
        fontSize: size,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}