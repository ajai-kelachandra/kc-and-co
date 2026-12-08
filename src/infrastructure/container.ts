import { listServices } from "@/application/use-cases/list-services";
import { inMemoryServiceRepository } from "@/infrastructure/repositories/in-memory-service-repository";

/** Composition root: the only place that wires implementations to use cases. */
export const container = {
  listServices: listServices(inMemoryServiceRepository),
};
