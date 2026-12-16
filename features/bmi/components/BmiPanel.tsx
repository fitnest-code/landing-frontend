type Props = {
  /** The heading and the fields. */
  children: React.ReactNode;
  result: React.ReactNode;
};

/** The navy panel on the home page and the BMI page, with a cyan glow behind the result. The same in both themes. */
const BmiPanel = ({ children, result }: Props) => (
  <div className="overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_72%,#0c6478,transparent_60%),linear-gradient(120deg,#0d3556,#03203a)] text-white lg:bg-[radial-gradient(circle_at_75%_38%,#0c6478,transparent_48%),linear-gradient(120deg,#0d3556,#03203a)]">
    {/* The panel can be very wide; its two halves stay close together. */}
    <div className="mx-auto grid max-w-6xl lg:min-h-[38rem] lg:grid-cols-2">
      <div className="flex flex-col justify-center gap-10 p-6 pt-10 sm:p-10 xl:p-14">{children}</div>
      <div className="flex items-center justify-center p-6 pb-10 sm:p-10 xl:p-14">{result}</div>
    </div>
  </div>
);

export default BmiPanel;
