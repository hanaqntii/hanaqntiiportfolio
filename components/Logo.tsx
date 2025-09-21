type LogoProps = {
  size: string;
};

export default function Logo({ size }: LogoProps) {
  return (
    <h1
      className={`${size} font-semibold text-center mb-10 mt-28 select-none`}
    >
      <span style={{ color: "var(--google-blue)" }}>H</span>
      <span style={{ color: "var(--google-red)" }}>a</span>
      <span style={{ color: "var(--google-yellow)" }}>n</span>
      <span style={{ color: "var(--google-blue)" }}>a</span>{" "}
      <span style={{ color: "var(--google-green)" }}>G</span>
      <span style={{ color: "var(--google-red)" }}>h</span>
      <span style={{ color: "var(--google-yellow)" }}>a</span>
      <span style={{ color: "var(--google-blue)" }}>n</span>
      <span style={{ color: "var(--google-green)" }}>a</span>
      <span style={{ color: "var(--google-red)" }}>t</span>
      <span style={{ color: "var(--google-yellow)" }}>i</span>
    </h1>
  );
}