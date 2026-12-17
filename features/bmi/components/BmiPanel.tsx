/** The same in both themes, with a cyan glow behind the result. */
export const BMI_BACKGROUND =
  "bg-[radial-gradient(circle_at_50%_72%,#0c6478,transparent_60%),linear-gradient(120deg,#0d3556,#03203a)] text-white lg:bg-[radial-gradient(circle_at_75%_38%,#0c6478,transparent_48%),linear-gradient(120deg,#0d3556,#03203a)]";

type Props = {
  /** The heading and the fields. */
  children: React.ReactNode;
  result: React.ReactNode;
};

/** The inside of the navy panel on the home page and the BMI page. */
const BmiPanel = ({ children, result }: Props) => (
  <div className="grid text-white lg:min-h-[38rem] lg:grid-cols-2">
    <div className="flex flex-col justify-center gap-10 p-6 pt-10 sm:p-10 xl:p-14">{children}</div>
    <div className="flex items-center justify-center p-6 pb-10 sm:p-10 xl:p-14">{result}</div>
  </div>
);

export default BmiPanel;
