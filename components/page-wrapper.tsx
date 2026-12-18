export function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-10 pt-12 sm:pt-16 pb-20 sm:pb-28">
      {children}
    </div>
  );
}

export function PageHeader({ title }: { title: string }) {
  return (
    <header className="mb-12 sm:mb-16 max-w-2xl">
      <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight leading-[1.1]">
        {title}
      </h1>
    </header>
  );
}

export function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className="font-display text-2xl sm:text-[1.75rem] font-normal tracking-tight mb-6 sm:mb-8 before:mb-3 before:block before:h-[3px] before:w-8 before:rounded-full before:bg-primary before:content-['']"
    >
      {children}
    </h2>
  );
}
