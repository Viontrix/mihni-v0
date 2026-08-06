import "@/lib/supabase/projects"

declare module "@/lib/supabase/projects" {
  export function updateProject(project: {
    id: string
    name?: string
    data?: unknown
    thumbnail?: string | null
  }): Promise<any>

  export function createProject(project: {
    name: string
    toolId?: string
    toolName?: string
    data?: unknown
    thumbnail?: string | null
    type?: string
    content?: unknown
    metadata?: Record<string, unknown>
  }): Promise<any>
}
