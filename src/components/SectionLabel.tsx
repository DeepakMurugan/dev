interface Props {
  label: string;
}

const SectionLabel = ({ label }: Props) => (
  <span className="inline-block text-xs font-semibold tracking-widest uppercase text-cyan mb-4">
    {label}
  </span>
);

export default SectionLabel;
