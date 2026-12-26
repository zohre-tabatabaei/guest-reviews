import type { Stay, StayRepository } from "@/domain/stays/stay";

export class InMemoryStayRepository implements StayRepository {
  constructor(private readonly stays: readonly Stay[]) {}

  async findById(id: string): Promise<Stay | null> {
    return this.stays.find((stay) => stay.id === id) ?? null;
  }
}
