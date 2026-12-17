/** With a cyan glow behind the result. */
export const BMI_BACKGROUND =
  "[--glow:#8fe3ea] dark:[--glow:#0c6478] bg-[radial-gradient(circle_at_50%_72%,var(--glow),transparent_60%),var(--fn-panel)] text-heading lg:bg-[radial-gradient(circle_at_75%_38%,var(--glow),transparent_48%),var(--fn-panel)]";

type Props = {
  /** The heading and the fields. */
  children: React.ReactNode;
  result: React.ReactNode;
};

/** The inside of the panel on the home page and the BMI page. */
const BmiPanel = ({ children, result }: Props) => (
  <div className="grid text-heading lg:min-h-[38rem] lg:grid-cols-2">
    <div className="flex flex-col justify-center gap-10 p-6 pt-10 sm:p-10 xl:p-14">{children}</div>
    <div className="flex items-center justify-center p-6 pb-10 sm:p-10 xl:p-14">{result}</div>
  </div>
);

export default BmiPanel;
