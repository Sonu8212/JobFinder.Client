import { useState, FormEvent } from 'react'
import { searchJobs, JobListing } from '../api/jobs'
import { useAuth } from '../context/AuthContext'

function JobCard({ job }: { job: JobListing }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-base truncate">{job.title}</h3>
          <p className="text-blue-600 text-sm font-medium mt-0.5">{job.companyName}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {job.location && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                📍 {job.location}
              </span>
            )}
            {job.isRemote && (
              <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">
                Remote
              </span>
            )}
            {job.employmentType && (
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                {job.employmentType}
              </span>
            )}
            {job.postedAt && (
              <span className="text-xs text-gray-400">{job.postedAt}</span>
            )}
          </div>
        </div>
        {job.applyUrl && (
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Apply
          </a>
        )}
      </div>

      {job.description && (
        <div className="mt-3">
          <p className={`text-sm text-gray-600 leading-relaxed ${expanded ? '' : 'line-clamp-3'}`}>
            {job.description}
          </p>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-blue-500 hover:text-blue-700 mt-1 font-medium"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        </div>
      )}
    </div>
  )
}

export default function JobSearchPage() {
  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [results, setResults] = useState<JobListing[]>([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)
  const { user, updateSearchPoints } = useAuth()

  const doSearch = async (p = 1) => {
    if (!keyword.trim()) return
    setError('')
    setLoading(true)
    try {
      const res = await searchJobs(keyword, location || undefined, p)
      if (p === 1) {
        setResults(res.results)
        setSearched(true)
      } else {
        setResults((prev) => [...prev, ...res.results])
      }
      setPage(p)
      setHasMore(res.results.length === 10)
      updateSearchPoints(res.remainingSearchPoints)
    } catch (err: any) {
      if (err.response?.status === 402) {
        setError('You have no search credits remaining.')
      } else {
        setError('Search failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    doSearch(1)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Find your next job</h1>
        <p className="text-gray-500 mt-1 text-sm">
          You have <span className="font-semibold text-blue-600">{user?.searchPoints ?? 0}</span> search credits remaining.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          required
          placeholder="Job title, keyword, or company"
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location (optional)"
          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      {searched && !loading && results.length === 0 && !error && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No jobs found for "{keyword}"</p>
          <p className="text-sm mt-1">Try different keywords or a broader location.</p>
        </div>
      )}

      <div className="space-y-4">
        {results.map((job, i) => (
          <JobCard key={i} job={job} />
        ))}
      </div>

      {hasMore && !loading && (
        <div className="mt-8 text-center">
          <button
            onClick={() => doSearch(page + 1)}
            className="bg-white border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Load more
          </button>
        </div>
      )}

      {loading && results.length > 0 && (
        <div className="mt-6 text-center text-sm text-gray-400">Loading more jobs...</div>
      )}
    </div>
  )
}
