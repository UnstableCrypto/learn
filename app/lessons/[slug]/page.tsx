import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getLesson, getAllLessons } from '@/lib/lessons'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  const lessons = getAllLessons()
  return lessons.map((lesson) => ({
    slug: lesson.slug,
  }))
}

export default function LessonPage({ params }: Props) {
  const lesson = getLesson(params.slug)

  if (!lesson) {
    notFound()
  }

  const content = lesson.content
    .replace(/```solidity\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hpul]|<pre|<li)(.+)$/gm, '<p>$1</p>')

  const lessons = getAllLessons()
  const currentIndex = lessons.findIndex(l => l.slug === params.slug)
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null

  return (
    <div className="container">
      <div style={{ marginBottom: '16px', color: '#888' }}>
        {lesson.module}
      </div>
      <h1 style={{ marginBottom: '32px' }}>{lesson.title}</h1>

      <div
        style={{ lineHeight: '1.8' }}
        dangerouslySetInnerHTML={{ __html: content }}
      />

      {lesson.code && (
        <div style={{ marginTop: '32px' }}>
          <h3 style={{ marginBottom: '12px', color: '#e8ff47' }}>Code Example</h3>
          <pre><code>{lesson.code}</code></pre>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '48px', paddingTop: '24px', borderTop: '2px solid #333' }}>
        {prevLesson ? (
          <Link href={`/lessons/${prevLesson.slug}`} className="btn btn-outline">
            ← {prevLesson.title}
          </Link>
        ) : <div />}
        {nextLesson ? (
          <Link href={`/lessons/${nextLesson.slug}`} className="btn">
            {nextLesson.title} →
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}