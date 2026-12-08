'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function NotFound() {
  const pathname = usePathname()
  const [requestedPath, setRequestedPath] = useState('')

  useEffect(() => {
    setRequestedPath(pathname)
  }, [pathname])

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
      <p className="border border-forest/45 bg-sheet px-4 py-6 font-mono text-lg text-forest">
        GET {requestedPath || '/<requested-path>'} -&gt; 404 Not Found
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex border border-forest px-4 py-2 font-mono text-[13px] uppercase tracking-[0.12em] text-cedar"
      >
        Home
      </Link>
    </div>
  )
}
