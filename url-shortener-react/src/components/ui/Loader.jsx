const Loader = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[360px] gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-borderSubtle border-t-brand animate-spin" />
      <p className="text-xs font-medium text-inkMuted">{label}</p>
    </div>
  );
};

export default Loader;
