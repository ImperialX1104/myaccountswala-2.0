export function calculateTravelMetric(type, a) {
  if (!Array.isArray(a) || a.length !== 3 || a.some(x => !Number.isFinite(x) || x < 0)) throw new Error("Enter valid non-negative numbers.");
  let value, detail;
  switch (type) {
    case "cost":
      if (!Number.isInteger(a[2]) || a[2] <= 0) throw new Error("Paying travellers must be a positive whole number.");
      value = a[0] + a[1] * a[2]; detail = `Fixed costs ${a[0]} + (${a[1]} × ${a[2]} travellers); per-person cost ${(value/a[2]).toFixed(2)}.`; break;
    case "markup":
      if (a[2] <= 0 || a[1] > 10000) throw new Error("Quantity must be positive and markup must be 10,000% or less.");
      value = a[0] * (1 + a[1] / 100) * a[2]; detail = `Unit selling price ${(a[0]*(1+a[1]/100)).toFixed(2)}; markup ${a[1]}% on cost; implied gross margin ${(a[1]/(100+a[1])*100).toFixed(2)}%.`; break;
    case "commission":
      if (a[1] > 100 || !Number.isInteger(a[2]) || a[2] <= 0) throw new Error("Commission rate must be 0–100% and transaction count must be a positive whole number.");
      value = a[0] * a[1] / 100 * a[2]; detail = `${a[0]} × ${a[1]}% × ${a[2]} transaction(s).`; break;
    case "break":
      if (a[1] <= a[2]) throw new Error("Selling price must exceed variable cost per traveller.");
      value = Math.ceil(a[0] / (a[1] - a[2])); detail = `Contribution per traveller ${a[1]-a[2]}; fixed costs ${a[0]}.`; break;
    case "refund":
      if (a[1] > 100) throw new Error("Cancellation percentage must be between 0 and 100.");
      value = Math.max(0, a[0] - a[0] * a[1] / 100 - a[2]); detail = `Received ${a[0]} less cancellation charge ${a[0]*a[1]/100} and other deductions ${a[2]}.`; break;
    case "fx":
      if (a[0] <= 0 || a[1] <= 0 || a[2] <= 0) throw new Error("Foreign amount and both exchange rates must be greater than zero.");
      value = (a[2] - a[1]) * a[0]; detail = `Booking INR value ${a[0]*a[1]}; settlement INR value ${a[0]*a[2]}. For a foreign-currency payable, a positive difference is an additional INR cost (loss); for a receivable, interpretation reverses.`; break;
    case "reconcile":
      value = a[0] - a[1] - a[2]; detail = `Invoice ${a[0]} − payments ${a[1]} − credit notes ${a[2]}. Negative means a net credit/overpayment.`; break;
    case "daily":
      if (!Number.isInteger(a[2]) || a[2] <= 0) throw new Error("Tour days must be a positive whole number.");
      value = (a[0] + a[1]) * a[2]; detail = `Daily cost ${a[0]+a[1]} × ${a[2]} days.`; break;
    default: throw new Error("Unknown calculator.");
  }
  return { value, detail, unit: type === "break" ? "travellers" : "INR" };
}
