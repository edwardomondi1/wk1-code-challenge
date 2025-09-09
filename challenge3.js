const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calculatePAYE(taxable) {
  let paye = 0;
  const bands = [
    { limit: 24000, rate: 0.10 },
    { limit: 8333, rate: 0.25 },
    { limit: 467667 / 12, rate: 0.30 },
    { limit: 300000 / 12, rate: 0.325 },
    { limit: Infinity, rate: 0.35 }
  ];

  let remaining = taxable;
  for (let band of bands) {
    if (remaining <= 0) break;
    const amount = Math.min(remaining, band.limit);
    paye += amount * band.rate;
    remaining -= amount;
  }
  return paye;
}

rl.question("Basic salary (KSh): ", basicStr => {
  rl.question("Benefits (KSh): ", benefitsStr => {
    const basic = parseFloat(basicStr);
    const benefits = parseFloat(benefitsStr);

    if (isNaN(basic) || isNaN(benefits) || basic < 0 || benefits < 0) {
      console.log("Invalid input. Please enter positive numbers.");
      rl.close();
      return;
    }

    const gross = basic + benefits;

    // NSSF calculation
    const tierI = Math.min(basic, 8000) * 0.06;
    const tierII = basic > 8000 ? (Math.min(basic, 72000) - 8000) * 0.06 : 0;
    const nssf = tierI + tierII;

    // SHIF calculation
    const shif = Math.max(gross * 0.0275, 300);

    // Housing Levy
    const housingLevy = gross * 0.015;

    // Taxable income (tax-deductible contributions subtracted)
    const taxable = gross - nssf - shif - housingLevy;

    // PAYE calculation
    let paye = calculatePAYE(taxable) - 2400; // personal relief
    paye = Math.max(0, paye);

    const net = gross - (nssf + shif + housingLevy + paye);

    console.log("\n--- Salary Breakdown ---");
    console.log(`Gross Salary: KSh ${gross.toFixed(2)}`);
    console.log(`NSSF Deduction: KSh ${nssf.toFixed(2)}`);
    console.log(`SHIF Deduction: KSh ${shif.toFixed(2)}`);
    console.log(`Housing Levy: KSh ${housingLevy.toFixed(2)}`);
    console.log(`PAYE (after relief): KSh ${paye.toFixed(2)}`);
    console.log(`Net Salary: KSh ${net.toFixed(2)}`);

    rl.close();
  });
});
