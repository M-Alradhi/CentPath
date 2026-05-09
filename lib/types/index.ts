export type UserRole = "student" | "supervisor" | "coordinator"

export interface UserData {
  uid: string
  email: string
  name: string
  role: UserRole
  createdAt: any
  studentId?: string
  department?: string
  projectId?: string
  supervisorId?: string
  allowSoloProject?: boolean
  soloProjectApprovedBy?: string
  soloProjectApprovedAt?: any
}

export interface Project {
  id: string
  title: string
  description: string
  status: "pending" | "approved" | "rejected" | "active" | "completed"
  progress: number 
  isTeamProject?: boolean
  studentId: string 
  studentIds?: string[] 
  supervisorId?: string
  supervisorIds?: string[] 
  teamMembers?: TeamMember[] 
  supervisors?: SupervisorInfo[] 
  startDate: any
  endDate?: any
  createdAt: any
  updatedAt?: any
  academicYear?: string
  semester?: string
  projectType?: string
  coSupervisorName?: string
  coSupervisorEmail?: string
  problemStatement?: string
  objectives?: string[]
  significance?: string
  literatureReview?: string
  references?: string
  timeline?: ProjectTimeline
  sameDepartment?: boolean
  plagiarismDeclaration?: boolean
}

export interface TeamMember {
  userId: string
  name: string
  email: string
  studentId?: string
  role: "leader" | "member"
  approved: boolean
  approvedAt?: any
}

export interface SupervisorInfo {
  userId: string
  name: string
  email: string
  role: "primary" | "secondary"
  assignedAt: any
}

export interface Task {
  id: string
  title: string
  description: string
  status: "pending" | "submitted" | "graded"
  priority: "low" | "medium" | "high"
  studentId: string
  supervisorId?: string
  projectId?: string
  maxGrade: number
  grade?: number
  weight: number
  feedback?: string
  submissionText?: string
  submittedFiles?: SubmittedFile[]
  submittedAt?: any
  submittedBy?: string 
  gradedAt?: any
  dueDate?: any
  createdAt: any
}

export interface SubmittedFile {
  id?: string
  name: string
  url: string
  downloadUrl?: string
  size: number
  type: string
  isImage: boolean
  uploadedAt?: any
}

export interface Meeting {
  id: string
  title: string
  description?: string
  date: any
  duration: number
  location?: string
  meetingLink?: string
  status: "scheduled" | "completed" | "cancelled"
  studentId: string
  supervisorId: string
  projectId?: string
  notes?: string
  createdAt: any
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: "info" | "success" | "warning" | "error" | "task" | "grade"
  read: boolean
  link?: string
  createdAt: any
}

export interface Department {
  id: string
  code: string 
  nameAr: string 
  nameEn: string
  description?: string
  isActive: boolean
  createdAt: any
  createdBy?: string
}

export interface ProjectTimeline {
  requirementCollection?: string 
  literatureReview?: string
  design?: string
  implementation?: string
  testingAndResults?: string
  reportWriting?: string
  presentation?: string
}
