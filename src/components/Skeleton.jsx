const Skeleton = ({ height = 200 }) => {
  return (
    <div
      className="skeleton"
      style={{ height: `${height}px` }}
      aria-hidden="true"
    />
  );
};

export default Skeleton;