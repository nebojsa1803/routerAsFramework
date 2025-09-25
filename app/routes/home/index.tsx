import AboutPreview from '~/components/AboutPreview'
import type { Route } from './+types'
import FeaturedProjects from '~/components/FeaturedProjects'
import type { Project } from '~/types'
import type { PostMeta } from '~/types'
import LatestPosts from '~/components/LatestPosts'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dev' },
    { name: 'description', content: 'Welcome to React Router!' },
  ]
}

export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[]; posts: PostMeta[] }> {
  const url = new URL(request.url)
  const [projectRes, postRes] = await Promise.all([
    fetch(`${import.meta.env.VITE_API_URL}/projects`),
    fetch(new URL('/posts-meta.json', url)),
  ])

  if (!projectRes.ok || !postRes.ok) {
    throw new Error('Failed to fetch projects or posts')
  }

  const [projects, posts] = await Promise.all([
    projectRes.json(),
    postRes.json(),
  ])

  return { projects, posts }
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const now = new Date().toISOString()

  if (typeof window === 'undefined') {
    console.log('Server render at: ', now)
  } else {
    console.log('Client Hydration At: ', now)
  }

  const { projects, posts } = loaderData

  return (
    <>
      <FeaturedProjects projects={projects} count={2} />
      <AboutPreview />
      <LatestPosts posts={posts} />
    </>
  )
}
