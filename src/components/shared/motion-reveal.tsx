export default function MotionReveal({ children }: { children: React.ReactNode }) {
  return (
    <div className="transition-opacity duration-500">{children}</div>
  );
}