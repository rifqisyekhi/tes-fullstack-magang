import { describe, expect, it } from "vitest";
import { samarkanNip } from "@/lib/format";

describe("samarkanNip", () => {
  it("menampilkan 6 digit awal dan 4 digit akhir", () => {
    expect(samarkanNip("198501012010011001")).toBe("198501********1001");
  });

  it("NIP pendek disamarkan seluruhnya", () => {
    expect(samarkanNip("1234567890")).toBe("**********");
    expect(samarkanNip("123")).toBe("***");
  });
});
