import { useState, useEffect } from 'react'
import { useAppStore } from '@/store/app-store'
import { ProjectForm } from '@/components/project-form'
import { ProjectManager, ProjectFormData } from '@/lib/project-manager'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useHotkeys } from 'react-hotkeys-hook'

export function ProjectFormModal() {
  const {
    isProjectFormOpen,
    projectFormMode,
    editingProjectId,
    setProjectFormOpen,
    addProject,
    updateProject,
    getProjectById,
  } = useAppStore()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [initialData, setInitialData] = useState<Partial<ProjectFormData> | undefined>(undefined)

  // Load project data when editing
  useEffect(() => {
    if (projectFormMode === 'edit' && editingProjectId) {
      const project = getProjectById(editingProjectId)
      if (project) {
        setInitialData(ProjectManager.transformProjectToForm(project))
      }
    } else {
      setInitialData(ProjectManager.getDefaultFormValues())
    }
  }, [projectFormMode, editingProjectId, getProjectById])

  // Close modal with Escape key
  useHotkeys(
    'escape',
    () => {
      if (isProjectFormOpen) {
        handleClose()
      }
    },
    { enabled: isProjectFormOpen }
  )

  const handleClose = () => {
    setProjectFormOpen(false)
    // Reset initial data after modal closes
    setTimeout(() => {
      setInitialData(undefined)
    }, 200)
  }

  const handleSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true)

    try {
      if (projectFormMode === 'create') {
        // Create new project
        const newProject = ProjectManager.transformFormToProject(data)
        addProject(newProject)

        // Success notification (you can add a toast notification here)
        console.log('✅ Project created successfully:', newProject.name)
      } else if (projectFormMode === 'edit' && editingProjectId) {
        // Update existing project
        const updatedProject = ProjectManager.transformFormToProject(data, editingProjectId)
        updateProject(editingProjectId, updatedProject)

        // Success notification
        console.log('✅ Project updated successfully:', updatedProject.name)
      }

      // Close modal
      handleClose()
    } catch (error) {
      console.error('❌ Error saving project:', error)
      // You can add error notification here
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    handleClose()
  }

  return (
    <Dialog open={isProjectFormOpen} onOpenChange={setProjectFormOpen}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {projectFormMode === 'create' ? 'Create New Project' : 'Edit Project'}
          </DialogTitle>
          <DialogDescription>
            {projectFormMode === 'create'
              ? 'Add a new project to your showcase. Fill in all the required fields below.'
              : 'Update the project information. Your changes will be saved immediately.'}
          </DialogDescription>
        </DialogHeader>

        {initialData && (
          <ProjectForm
            initialData={initialData}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={isSubmitting}
            mode={projectFormMode}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
