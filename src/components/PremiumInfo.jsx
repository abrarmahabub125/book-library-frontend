/* 🔹 Premium Info Box */
function PremiumInfo({ label, value }) {
  return (
    <div className="rounded-2xl p-4">
      <p className="text-secondary text-xs tracking-widest uppercase">
        {label}
      </p>
      <p className="text-primary mt-1 text-base font-semibold">{value}</p>
    </div>
  );
}
export default PremiumInfo;
