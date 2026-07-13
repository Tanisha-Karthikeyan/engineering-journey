export interface Journey {
  id: string;
  title: string;
  description: string;
  order: number;
  completed: boolean;
}

export interface JourneySection {
  id: string;
  title: string;
  description: string;
  journeys: Journey[];
}
