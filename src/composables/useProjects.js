import projects from '@/data/projects.json'

function sortedProjects() {
  return [...projects].sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function useProjects() {
  const allProjects = sortedProjects()

  function getFeaturedProjects(limit = 3) {
    return allProjects.filter((project) => project.featured).slice(0, limit)
  }

  function getProjectBySlug(slug) {
    return allProjects.find((project) => project.slug === slug) || null
  }

  function getAdjacentProjects(slug) {
    const index = allProjects.findIndex((project) => project.slug === slug)
    if (index === -1) return { previous: null, next: null }
    return {
      previous: index > 0 ? allProjects[index - 1] : null,
      next: index < allProjects.length - 1 ? allProjects[index + 1] : null,
    }
  }

  function formatDate(value) {
    if (!value) return '—'
    return new Date(value).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  return {
    allProjects,
    getFeaturedProjects,
    getProjectBySlug,
    getAdjacentProjects,
    formatDate,
  }
}
