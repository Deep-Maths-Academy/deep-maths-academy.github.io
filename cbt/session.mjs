// Supply an authenticated supabase-js client. Never use a service key.
export async function openExam(db, test, onChange = () => {}) {
  async function rpc(name, args) {
    const {data, error} = await db.rpc(name, args)
    if (error) throw error
    return data
  }

  const id = typeof test === 'object'
    ? test.resume || await rpc('cbt_practice', test)
    : await rpc('cbt_start', {p_test: test})
  const state = await rpc('cbt_sync', {p_attempt: id})
  const remaining = () => Math.max(0, end - performance.now())
  let end = performance.now() + (Date.parse(state.deadline) - Date.parse(state.now))
  let pending = {}, running, timer, closed = false, submitting = false

  function schedule(delay) {
    clearTimeout(timer)
    if (!closed && !state.submitted) timer = setTimeout(() => {
      sync().catch(() => {}) // sync reports errors and schedules recovery
    }, delay)
  }

  async function flush() {
    const changes = pending
    pending = {}
    const submit = submitting
    let update
    try {
      update = await rpc('cbt_sync', {
        p_attempt: id, p_revision: state.revision, p_changes: changes, p_submit: submit
      })
    } catch (error) {
      pending = {...changes, ...pending}
      submitting = false
      if (error.code === 'P0001') closed = true // reload on stale revision
      else schedule(3000)
      onChange({error, reload: closed})
      throw error
    }
    Object.assign(state, update)
    end = performance.now() + (Date.parse(state.deadline) - Date.parse(state.now))
    if (state.submitted) delete state.items
    const dirty = Object.keys(pending).length > 0
    schedule(dirty ? 0 : Math.min(30000, remaining() + 100))
    onChange({...update, dirty})
    return update
  }

  function sync() {
    if (!running) running = flush().finally(() => { running = null })
    return running
  }

  schedule(Math.min(30000, remaining() + 100))
  return {
    id, state, remaining,
    answer(position, value) {
      if (closed || submitting || state.submitted || !remaining()) throw Error('Exam closed')
      const item = state.items.find(q => q.position === position)
      if (!item) throw Error('Unknown question')
      if (Array.isArray(value)) value = value.join(',') || null
      if (value !== null) {
        value = String(value).trim()
        const patterns = {
          MSQ: /^[a-d1-4](,[a-d1-4])*$/i,
          TF: /^(true|false)$/i,
          NAT: /^[+-]?(\d+(\.\d*)?|\.\d+)$/
        }
        if (value.length > 128 || !patterns[item.format].test(value)) throw Error('Invalid answer')
      }
      item.response = pending[position] = value
      schedule(200)
    },
    async submit() {
      if (closed) throw Error('Reload attempt')
      submitting = true
      clearTimeout(timer)
      if (running) await running
      return state.submitted ? state : sync()
    },
    close() {
      closed = true
      clearTimeout(timer)
    }
  }
}
