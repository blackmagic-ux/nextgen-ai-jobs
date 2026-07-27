export type WorkMode = "Remote" | "On-site" | "Hybrid"

export type JobSector = "Government" | "Private" | "Startup" | "NGO"

export type EmploymentType = "Full-time" | "Part-time" | "Internship" | "Contract" | "Freelance"

export type ExperienceLevel = "Fresher" | "1-3 Years" | "3-5 Years" | "5+ Years"

export type EducationLevel = "10th Pass" | "12th Pass" | "ITI / Diploma" | "Graduate" | "Post Graduate"

export interface Job {
  id: string
  title: string
  company: string
  companyVerified: boolean
  logoText: string
  location: string
  country: string
  workMode: WorkMode
  sector: JobSector
  employmentType: EmploymentType
  experience: ExperienceLevel
  education: EducationLevel
  salaryMin: number
  salaryMax: number
  currency: string
  salaryPeriod: "year" | "month"
  skills: string[]
  postedDaysAgo: number
  applicants: number
  /** 0-100 semantic match score produced by the recommendation engine. */
  matchScore: number
  featured?: boolean
  summary: string
}

export interface JobFilters {
  query: string
  location: string
  sector: JobSector | "All"
  workMode: WorkMode | "All"
  employmentType: EmploymentType | "All"
  experience: ExperienceLevel | "All"
  education: EducationLevel | "All"
  minSalary: number
}

export const DEFAULT_FILTERS: JobFilters = {
  query: "",
  location: "",
  sector: "All",
  workMode: "All",
  employmentType: "All",
  experience: "All",
  education: "All",
  minSalary: 0,
}
