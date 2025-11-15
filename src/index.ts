import { Saga } from "./saga";
import { PaymentService } from "./steps/payment";
import { InventoryService } from "./steps/inventory";
import { ShippingService } from "./steps/shipping";

const saga = new Saga([
  PaymentService,
  InventoryService,
  ShippingService
]);

saga.run();
