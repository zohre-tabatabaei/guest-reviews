import type { Stay, StayRepository } from "@/domain/stays/stay";

export class GetStay {
  constructor(private readonly stays: StayRepository) {}

  execute(id: string): Promise<Stay | null> {
    return this.stays.findById(id);
  }
}
