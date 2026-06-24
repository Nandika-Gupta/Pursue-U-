// Shared API/display types for the PursueU client.

export type College = {
  id: string;
  name: string;
  short: string;
  city: string;
  state: string;
  type: string;
  est: number;
  nirf: number;
  rating: number;
  reviewsCount: number;
  placementRate: number | null;
  feesYear: number;
  feesTotal: number;
  avgPkg: number | null;
  highPkg: number | null;
  featured: boolean;
  about: string;
  campus: string;
  students: number;
  faculty: number;
  accreditation: string;
  exams: string[];
  tags: string[];
  recruiters: string[];
};

export type Course = { id: string; name: string; duration: string; fees: number; seats: number };
export type Review = { id: string; author: string; role: string; year: number; rating: number; text: string };
export type Cutoff = { id: string; exam: string; closingRank: number };

export type CollegeDetail = College & {
  courses: Course[];
  reviews: Review[];
  cutoffs: Cutoff[];
};

export type Comparison = { id: string; title: string; collegeIds: string[]; createdAt: string };

export type PredictMatch = {
  id: string;
  name: string;
  city: string;
  state: string;
  type: string;
  rating: number;
  avgPkg: number | null;
  closingRank: number;
};
