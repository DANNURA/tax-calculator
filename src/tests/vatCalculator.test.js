import { describe, it, expect } from "vitest";
import { calculateVAT } from "../utils/vatCalculator";

describe("calculateVAT utility", () => {
  it("should calculate VAT and total for a single product", () => {
    const subtotal = 1000;
    const result = calculateVAT(subtotal);

    expect(result.vat).toBeCloseTo(75);
    expect(result.total).toBeCloseTo(1075);
  });

  it("should calculate VAT and total for a single custom item", () => {
    const subtotal = 500;
    const result = calculateVAT(subtotal);

    expect(result.vat).toBeCloseTo(37.5);
    expect(result.total).toBeCloseTo(537.5);
  });

  it("should calculate VAT and total for multiple products", () => {
    const subtotal = 1000 + 2000 + 500;
    const result = calculateVAT(subtotal);

    expect(result.vat).toBeCloseTo(262.5);
    expect(result.total).toBeCloseTo(3762.5);
  });

  it("should calculate VAT and total for combination of products and custom items", () => {
    const subtotal = 1000 + 500 + 200; // products + custom = 1700
    const result = calculateVAT(subtotal);

    expect(result.vat).toBeCloseTo(127.5);
    expect(result.total).toBeCloseTo(1827.5); // fixed
  });

  it("should return 0 VAT and total for 0 subtotal", () => {
    const result = calculateVAT(0); // now allowed
    expect(result.vat).toBe(0);
    expect(result.total).toBe(0);
  });

  it("should handle decimal prices correctly", () => {
    const subtotal = 123.45 + 67.89;
    const result = calculateVAT(subtotal);

    const expectedVAT = subtotal * 0.075;
    const expectedTotal = subtotal + expectedVAT;

    expect(result.vat).toBeCloseTo(expectedVAT);
    expect(result.total).toBeCloseTo(expectedTotal);
  });

  it("should handle large numbers correctly", () => {
    const subtotal = 1000000;
    const result = calculateVAT(subtotal);

    expect(result.vat).toBeCloseTo(75000);
    expect(result.total).toBeCloseTo(1075000);
  });
});
