import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Plus, Trash2, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import TextareaAutosize from 'react-textarea-autosize'
import {
  ProjectFormData,
  projectFormSchema,
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  COMMON_TAGS,
} from '@/lib/project-manager'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useState } from 'react'

interface ProjectFormProps {
  initialData?: Partial<ProjectFormData>
  onSubmit: (data: ProjectFormData) => void
  onCancel: () => void
  isSubmitting?: boolean
  mode: 'create' | 'edit'
}

export function ProjectForm({
  initialData,
  onSubmit,
  onCancel,
  isSubmitting = false,
  mode,
}: ProjectFormProps) {
  const [tagInput, setTagInput] = useState('')
  const [showTagSuggestions, setShowTagSuggestions] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isDirty },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: initialData || {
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
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'features' as never,
  })

  const currentTags = watch('tags') || []

  const handleAddTag = (tag: string) => {
    const trimmedTag = tag.trim()
    if (trimmedTag && !currentTags.includes(trimmedTag)) {
      setValue('tags', [...currentTags, trimmedTag], { shouldValidate: true, shouldDirty: true })
      setTagInput('')
      setShowTagSuggestions(false)
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setValue(
      'tags',
      currentTags.filter((tag) => tag !== tagToRemove),
      { shouldValidate: true, shouldDirty: true }
    )
  }

  const handleFormCancel = () => {
    if (isDirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        onCancel()
      }
    } else {
      onCancel()
    }
  }

  const filteredTagSuggestions = COMMON_TAGS.filter(
    (tag) =>
      tag.toLowerCase().includes(tagInput.toLowerCase()) && !currentTags.includes(tag)
  ).slice(0, 5)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-border">
          <h3 className="text-lg font-semibold">Basic Information</h3>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Required information about your project</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Project Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="required">
            Project Name
          </Label>
          <Input
            id="name"
            {...register('name')}
            placeholder="e.g., BARQ — SLA Tracking"
            className={cn(errors.name && 'border-red-500')}
            autoFocus
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </div>

        {/* Tagline */}
        <div className="space-y-2">
          <Label htmlFor="tagline" className="required">
            Tagline
          </Label>
          <Input
            id="tagline"
            {...register('tagline')}
            placeholder="Brief one-line description"
            className={cn(errors.tagline && 'border-red-500')}
          />
          {errors.tagline && <p className="text-sm text-red-500">{errors.tagline.message}</p>}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="required">
            Description
          </Label>
          <TextareaAutosize
            id="description"
            {...register('description')}
            placeholder="Detailed description of your project"
            className={cn(
              'flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
              errors.description && 'border-red-500'
            )}
            minRows={3}
            maxRows={6}
          />
          {errors.description && (
            <p className="text-sm text-red-500">{errors.description.message}</p>
          )}
        </div>

        {/* Status & Owner Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status" className="required">
              Status
            </Label>
            <select
              id="status"
              {...register('status')}
              className={cn(
                'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                errors.status && 'border-red-500'
              )}
            >
              {PROJECT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.status && <p className="text-sm text-red-500">{errors.status.message}</p>}
          </div>

          {/* Owner */}
          <div className="space-y-2">
            <Label htmlFor="owner" className="required">
              Owner/Team
            </Label>
            <Input
              id="owner"
              {...register('owner')}
              placeholder="e.g., Engineering Team"
              className={cn(errors.owner && 'border-red-500')}
            />
            {errors.owner && <p className="text-sm text-red-500">{errors.owner.message}</p>}
          </div>
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category" className="required">
            Category
          </Label>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <div className="relative">
                <input
                  {...field}
                  list="category-suggestions"
                  placeholder="Select or type a category"
                  className={cn(
                    'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    errors.category && 'border-red-500'
                  )}
                />
                <datalist id="category-suggestions">
                  {PROJECT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>
            )}
          />
          {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <Label htmlFor="tags" className="required">
            Tags
          </Label>
          <div className="space-y-2">
            {/* Tag input */}
            <div className="relative">
              <Input
                id="tags"
                value={tagInput}
                onChange={(e) => {
                  setTagInput(e.target.value)
                  setShowTagSuggestions(e.target.value.length > 0)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleAddTag(tagInput)
                  }
                }}
                placeholder="Type a tag and press Enter"
                className={cn(currentTags.length === 0 && errors.tags && 'border-red-500')}
              />
              {/* Tag suggestions */}
              {showTagSuggestions && filteredTagSuggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-popover border border-border rounded-md shadow-lg">
                  {filteredTagSuggestions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleAddTag(tag)}
                      className="w-full px-3 py-2 text-left text-sm hover:bg-accent transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Current tags */}
            <div className="flex flex-wrap gap-2">
              {currentTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
          {errors.tags && <p className="text-sm text-red-500">{errors.tags.message}</p>}
        </div>
      </div>

      {/* Features Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-border">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-semibold">Features</h3>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Key features of your project</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append('')}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Feature
          </Button>
        </div>

        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2">
              <Input
                {...register(`features.${index}`)}
                placeholder={`Feature ${index + 1}`}
                className={cn(
                  'flex-1',
                  errors.features?.[index] && 'border-red-500'
                )}
              />
              {fields.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
        {errors.features && <p className="text-sm text-red-500">{errors.features.message}</p>}
      </div>

      {/* PRD Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-border">
          <h3 className="text-lg font-semibold">Product Requirements</h3>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p>Detailed PRD in Markdown format</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <div className="space-y-2">
          <Label htmlFor="prd" className="required">
            PRD Content (Markdown)
          </Label>
          <TextareaAutosize
            id="prd"
            {...register('prd')}
            placeholder="# Product Requirements Document&#10;&#10;## Overview&#10;...your PRD content in Markdown format"
            className={cn(
              'flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-mono',
              errors.prd && 'border-red-500'
            )}
            minRows={10}
            maxRows={20}
          />
          {errors.prd && <p className="text-sm text-red-500">{errors.prd.message}</p>}
        </div>

        {/* Demo URL */}
        <div className="space-y-2">
          <Label htmlFor="demoUrl">Demo URL (Optional)</Label>
          <Input
            id="demoUrl"
            {...register('demoUrl')}
            type="url"
            placeholder="https://demo.example.com"
            className={cn(errors.demoUrl && 'border-red-500')}
          />
          {errors.demoUrl && <p className="text-sm text-red-500">{errors.demoUrl.message}</p>}
        </div>
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-between pt-6 border-t border-border">
        <p className="text-sm text-muted-foreground">
          {isDirty && <span className="text-amber-500">• Unsaved changes</span>}
        </p>
        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={handleFormCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Project' : 'Update Project'}
          </Button>
        </div>
      </div>
    </form>
  )
}
