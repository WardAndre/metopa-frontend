export interface ProblemDetails {
  type?: string
  title?: string
  status?: number
  detail?: string
  instance?: string
}

function normalizeProblemDetails(payload: unknown): ProblemDetails | undefined {
  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    return undefined
  }

  const data = payload as Record<string, unknown>
  const problem: ProblemDetails = {}

  for (const key of ['type', 'title', 'detail', 'instance'] as const) {
    const value = data[key]

    if (typeof value === 'string') {
      problem[key] = value
    }
  }

  if (typeof data.status === 'number' && Number.isInteger(data.status)) {
    problem.status = data.status
  }

  return Object.keys(problem).length > 0 ? problem : undefined
}

export class HttpError extends Error {
  readonly status: number
  readonly problem: ProblemDetails | undefined

  constructor(status: number, payload?: unknown, options?: ErrorOptions) {
    super(`HTTP request failed (${status})`, options)

    this.name = 'HttpError'
    this.status = status
    this.problem = normalizeProblemDetails(payload)
  }
}

export class HttpTransportError extends Error {
  constructor(cause: unknown) {
    super('HTTP request could not be completed', { cause })

    this.name = 'HttpTransportError'
  }
}

export class HttpResponseError extends Error {
  readonly status: number

  constructor(status: number, message: string, options?: ErrorOptions) {
    super(message, options)

    this.name = 'HttpResponseError'
    this.status = status
  }
}
