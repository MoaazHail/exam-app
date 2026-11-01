export type Subject = {
  _id: string;
  name: string;
  icon: string;
  createdAt: string; // ISO date string
};

export type SubjectsResponse = {
  metadata: PaginationMetadata;
  subjects: Subject[];
};