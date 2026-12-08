import type { Service } from "@/domain/entities/service";
import type { ServiceRepository } from "@/domain/repositories/service-repository";

const services: readonly Service[] = [
  { id: "1", name: "Example service", summary: "Replace with real content." },
];

export const inMemoryServiceRepository: ServiceRepository = {
  async findAll() {
    return services;
  },
};
