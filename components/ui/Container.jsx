export default function Container({ children, className = "" }) {
  return (
    <section className={`mx-auto max-w-7xl container-padding ${className}`}>
      {children}
    </section>
  );
}