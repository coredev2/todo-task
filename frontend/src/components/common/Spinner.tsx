const Spinner = ({ size = 24 }: { size?: number }) => (
  <div
    className="flex items-center justify-center"
    style={{ width: size, height: size }}
  >
    <div
      className="animate-spin rounded-full"
      style={{
        width: size,
        height: size,
        border: "3px solid rgba(255,255,255,0.05)",
        borderTopColor: "rgba(99,102,241,1)",
      }}
    />
  </div>
);

export default Spinner;
