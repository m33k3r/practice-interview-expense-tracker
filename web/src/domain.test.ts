import { it, expect } from "vitest";
import * as domain from "./domain";
it("keeps cents", () => expect(domain.usd(305)).toBe("$3.05"));
