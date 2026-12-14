import test from "node:test";
import assert from "node:assert/strict";
import { deliveryRecord, validDelivery } from "../lib/storefront/pesach-delivery.ts";

for (const [subtotal, standard, specific] of [
  [349999, 120, 220],
  [350000, 120, 220],
  [350001, 0, 100],
]) {
  test(`Pesach fees at ${subtotal} agorot before delivery`, () => {
    assert.equal(deliveryRecord({ kind: "standard" }, subtotal).fee, standard);
    assert.deepEqual(deliveryRecord({ kind: "specific", date: "2027-04-19", fee: 0 }, subtotal),
      { kind: "specific", date: "2027-04-19", fee: specific });
    assert.deepEqual(deliveryRecord({ kind: "chol-hamoed" }, subtotal), { kind: "chol-hamoed", fee: 350 });
  });
}

test("Only pre-Pesach date requests accept a date, excluding Shabbos", () => {
  for (const date of ["2027-04-14", "2027-04-19", "2027-04-21"]) {
    assert.ok(validDelivery({ kind: "specific", date }));
  }
  for (const date of [undefined, "2027-04-13", "2027-04-17", "2027-04-22", "2027-04-26"]) {
    assert.equal(validDelivery({ kind: "specific", date }), false);
  }
  for (const kind of ["standard", "chol-hamoed"]) {
    assert.ok(validDelivery({ kind }));
    assert.equal(validDelivery({ kind, date: "2027-04-15" }), false);
  }
  assert.equal(validDelivery({ kind: "unknown" }), false);
});
