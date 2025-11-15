import { SagaStep } from "../saga";

export const ShippingService: SagaStep = {
  name: "ShippingService",
  action: async () => {
    throw new Error("Shipping failed");
  },
  compensation: async () => {
    return "Shipping cancellation logged";
  }
};
