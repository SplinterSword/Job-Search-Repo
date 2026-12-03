type Props = {
  label: string;
};

export default function SectionHeading({ label }: Props) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-black">{label}</h2>
      <span className="h-px flex-1 bg-black/15" />
    </div>
  );
}
