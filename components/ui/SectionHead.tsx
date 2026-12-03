type Props = {
  title: string;
  line?: string;
  index?: string;
  id?: string;
  className?: string;
};

export default function SectionHead({ title, line, index, id, className = "" }: Props) {
  return (
    <div className={`grid gap-6 md:grid-cols-12 ${className}`}>
      <div className="md:col-span-8">
        {index && <p className="text-label mb-6 text-steel">{index}</p>}
        <h2 id={id} className="text-h2 text-bone">
          {title}
        </h2>
      </div>
      {line && <p className="max-w-md self-end text-steel md:col-span-4">{line}</p>}
    </div>
  );
}
