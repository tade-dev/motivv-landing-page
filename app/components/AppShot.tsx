export default function AppShot({
  name,
  alt,
  className = "",
  width = 2320,
  height = 1510,
}: {
  name: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <picture className={`app-shot ${className}`.trim()}>
      <source srcSet={`/shots/${name}-dark.png`} media="(prefers-color-scheme: dark)" />
      <img src={`/shots/${name}-light.png`} alt={alt} width={width} height={height} />
    </picture>
  );
}
