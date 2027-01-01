export default function Logo({ height = 22 }: { height?: number }) {
  const width = Math.round((height * 806.615) / 172.756);

  return (
    <picture className="brand-lockup">
      <source
        srcSet="/brand/lockup-horizontal-colour-on-dark.svg"
        media="(prefers-color-scheme: dark)"
      />
      <img
        src="/brand/lockup-horizontal-colour.svg"
        alt="Motivv"
        width={width}
        height={height}
      />
    </picture>
  );
}
