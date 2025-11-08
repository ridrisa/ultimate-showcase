import { z } from 'zod'
import { Project } from '@/types/project'

// Validation schema for project form
export const projectFormSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters').max(100, 'Name too long'),
  tagline: z.string().min(10, 'Tagline must be at least 10 characters').max(200, 'Tagline too long'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  status: z.enum(['Live', 'In Progress', 'Design', 'In Pilot']),
  owner: z.string().min(2, 'Owner is required'),
  tags: z.array(z.string()).min(1, 'At least one tag is required').max(10, 'Maximum 10 tags allowed'),
  category: z.string().min(2, 'Category is required'),
  features: z.array(z.string()).min(1, 'At least one feature is required'),
  prd: z.string().min(50, 'PRD must be at least 50 characters'),
  demoUrl: z.union([z.string().url('Must be a valid URL'), z.literal('')]).optional(),
})

export type ProjectFormData = z.infer<typeof projectFormSchema>

/**
 * Project Manager - Utility class for project operations
 */
export class ProjectManager {
  /**
   * Generate unique ID for user-created projects
   */
  static generateId(): string {
    const timestamp = Date.now()
    const random = Math.random().toString(36).substr(2, 9)
    return `user-${timestamp}-${random}`
  }

  /**
   * Get current date in YYYY-MM-DD format
   */
  static getCurrentDate(): string {
    return new Date().toISOString().split('T')[0]
  }

  /**
   * Validate project data against schema
   */
  static validateProject(data: unknown): ProjectFormData {
    return projectFormSchema.parse(data)
  }

  /**
   * Transform form data to Project object
   */
  static transformFormToProject(formData: ProjectFormData, existingId?: string): Project {
    return {
      id: existingId || this.generateId(),
      name: formData.name,
      tagline: formData.tagline,
      description: formData.description,
      status: formData.status,
      owner: formData.owner,
      tags: formData.tags,
      category: formData.category,
      features: formData.features,
      prd: formData.prd,
      demoUrl: formData.demoUrl || undefined,
      updated: this.getCurrentDate(),
    }
  }

  /**
   * Transform Project to form data
   */
  static transformProjectToForm(project: Project): ProjectFormData {
    return {
      name: project.name,
      tagline: project.tagline,
      description: project.description,
      status: project.status,
      owner: project.owner,
      tags: project.tags,
      category: project.category,
      features: project.features,
      prd: project.prd,
      demoUrl: project.demoUrl || '',
    }
  }

  /**
   * Export projects as JSON string
   */
  static exportProjects(projects: Project[]): string {
    return JSON.stringify(projects, null, 2)
  }

  /**
   * Import projects from JSON string
   */
  static importProjects(jsonString: string): Project[] {
    try {
      const data = JSON.parse(jsonString)
      if (!Array.isArray(data)) {
        throw new Error('Invalid format: Expected an array')
      }
      return data.map((item) => {
        const validated = projectFormSchema.parse(item)
        return this.transformFormToProject(validated)
      })
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errorMessages = error.issues.map((issue) => issue.message).join(', ')
        throw new Error(`Validation error: ${errorMessages}`)
      }
      throw error
    }
  }

  /**
   * Check localStorage capacity
   * Returns percentage used (0-100)
   */
  static checkStorageCapacity(): number {
    try {
      const total = 5 * 1024 * 1024 // 5MB typical limit
      let used = 0

      for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length
        }
      }

      return Math.round((used / total) * 100)
    } catch {
      return 0
    }
  }

  /**
   * Check if a project is user-created
   */
  static isUserProject(projectId: string): boolean {
    return projectId.startsWith('user-')
  }

  /**
   * Get default form values
   */
  static getDefaultFormValues(): ProjectFormData {
    return {
      name: '',
      tagline: '',
      description: '',
      status: 'Design' as const,
      owner: '',
      tags: [],
      category: '',
      features: [''],
      prd: '',
      demoUrl: '',
    }
  }
}

/**
 * Custom error class for project operations
 */
export class ProjectError extends Error {
  constructor(
    message: string,
    public code: 'VALIDATION' | 'STORAGE' | 'NOT_FOUND' | 'UNKNOWN',
    public details?: unknown
  ) {
    super(message)
    this.name = 'ProjectError'
  }
}

/**
 * Predefined categories for suggestions
 */
export const PROJECT_CATEGORIES = [
  'Operations & Logistics',
  'Education & Learning',
  'Data & Analytics',
  'Field Operations',
  'E-Commerce',
  'Healthcare',
  'Finance',
  'Marketing',
  'Human Resources',
  'Customer Support',
  'Product Management',
  'Developer Tools',
  'Security',
  'Other',
]

/**
 * Common tags for suggestions
 */
export const COMMON_TAGS = [
  'AI/ML',
  'Analytics',
  'API',
  'AR',
  'Backend',
  'BigData',
  'Bilingual',
  'CMS',
  'Dashboard',
  'Education',
  'Forecasting',
  'Frontend',
  'Integration',
  'IoT',
  'Logistics',
  'Merchant Portal',
  'Mobile',
  'Multi-tenant',
  'Offline-First',
  'Real-time',
  'SLA',
  'Web',
]

/**
 * Status options
 */
export const PROJECT_STATUSES: Array<Project['status']> = [
  'Design',
  'In Progress',
  'In Pilot',
  'Live',
]
