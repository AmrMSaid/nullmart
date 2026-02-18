interface HeadingProps {
  title: string;
}

export default function Heading({ title }: HeadingProps) {
  return (
    <div className="w-full max-w-5xl px-4 py-4">
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
    </div>
  );
}
