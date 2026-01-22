export default function VatResult({ vat, total }) {
  if (vat == null || total == null) return null;

  return (
    <div className="result-card">
      <p>VAT (7.5%): ₦{vat.toFixed(2)}</p>
      <p>Total Payable: ₦{total.toFixed(2)}</p>
    </div>
  );
}
