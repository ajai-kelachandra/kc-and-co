import type { Service } from "@/domain/entities/service";

/** Port: the domain defines what it needs, infrastructure supplies it. */
export interface ServiceRepository {
  findAll(): Promise<readonly Service[]>;
}
