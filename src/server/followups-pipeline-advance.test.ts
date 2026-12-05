import { describe, expect, it } from "vitest";
import {
  advancePipelineOnCustomerReply,
  advancePipelineOnOperatorOutbound,
  advancePipelineOnOrderDelivered,
  advancePipelineOnOrderPlaced,
} from "@/server/followups-pipeline-advance";

describe("pipeline advance helpers", () => {
  it("expone las reglas autónomas del pipeline", () => {
    expect(typeof advancePipelineOnCustomerReply).toBe("function");
    expect(typeof advancePipelineOnOperatorOutbound).toBe("function");
    expect(typeof advancePipelineOnOrderPlaced).toBe("function");
    expect(typeof advancePipelineOnOrderDelivered).toBe("function");
  });
});
