import { SagaStep } from "../saga";

export const InventoryService: SagaStep = {
  name: "InventoryService",
  action: async () => {
    return "Item reserved";
  },
  compensation: async () => {
    return "Reservation cancelled";
  }
};
