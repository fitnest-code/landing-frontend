
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container = ({ children, className }: ContainerProps) => {
  return (
    <div className={`w-full px-(--fn-edge) ${className}`}>{children}</div>
  )
}

export default Container