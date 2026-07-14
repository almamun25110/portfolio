const stats = [
  {
    value: "20+",
    label: "Projects",
  },

  {
    value: "2+",
    label: "Years Learning",
  },

  {
    value: "100%",
    label: "Passion",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-12 grid grid-cols-3 gap-6">
      {stats.map((item) => (
        <div key={item.label}>
          <h3 className="text-3xl font-bold">
            {item.value}
          </h3>

          <p className="text-muted-foreground">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}