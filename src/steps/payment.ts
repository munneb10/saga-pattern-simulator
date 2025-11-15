import { SagaStep } from "../saga";

export const PaymentService: SagaStep = {
  name: "PaymentService",
  action: async () => {
    return "Payment charged";
  },
  compensation: async () => {
    return "Payment refunded";
  }
};
