import type { Service } from "@/domain/entities/service";
import type { ServiceRepository } from "@/domain/repositories/service-repository";

export function listServices(repo: ServiceRepository) {
  return async (): Promise<readonly Service[]> => repo.findAll();
}
