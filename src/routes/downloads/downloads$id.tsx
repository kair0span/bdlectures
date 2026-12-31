import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/downloads/downloads$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/downloads/downloads$id"!</div>
}
