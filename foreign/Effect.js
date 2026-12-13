export function catch_thrown(body, handler) {
  try {
    return body()
  } catch (error) {
    return handler(error)
  }
}

export function ensure_run(body, cleanup) {
  try {
    return body()
  } finally {
    cleanup()
  }
}

export function thrown_message(error) {
  if (error instanceof Error) return error.message
  return String(error)
}
