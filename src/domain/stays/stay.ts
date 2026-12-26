export interface Stay {
  id: string;
  name: string;
}

export interface StayRepository {
  findById(id: string): Promise<Stay | null>;
}
