export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  skills?: string;
  motivation?: string;
  major?: string;
  university?: string;
  profileImage?: string; // Data URL
  gallery?: string[];    // Data URL list
  createdAt: string;
};
