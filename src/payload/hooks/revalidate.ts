import { revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

/**
 * On-demand revalidation. An edit in /admin expires only the cache tags it
 * affects, so the static pages that use them are rebuilt on their next visit
 * (no redeploy). `expire: 0` means the next visitor gets fresh content, not a
 * stale copy.
 *
 * Bulk jobs (seed, imports) pass `context: { disableRevalidate: true }`.
 * Outside a Next.js request (e.g. `payload run`) revalidateTag throws; that is
 * caught and logged, never surfaced to the editor.
 */
export function expireTags(req: PayloadRequest, tags: Array<string | null | undefined>) {
  if (req.context?.disableRevalidate) return
  const unique = [...new Set(tags.filter((t): t is string => Boolean(t)))]
  for (const tag of unique) {
    try {
      revalidateTag(tag, { expire: 0 })
    } catch (err) {
      req.payload.logger.warn(`revalidateTag("${tag}") skipped: ${(err as Error).message}`)
    }
  }
  if (unique.length) req.payload.logger.info(`Revalidated: ${unique.join(', ')}`)
}

type TagsFor<T> = (args: {
  doc: T
  previousDoc?: T
  req: PayloadRequest
}) => Array<string | null | undefined> | Promise<Array<string | null | undefined>>

/** afterChange + afterDelete hooks for a collection. */
export function revalidateCollection<T = Record<string, unknown>>(tagsFor: TagsFor<T>) {
  const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
    expireTags(req, await tagsFor({ doc: doc as T, previousDoc: previousDoc as T, req }))
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
    expireTags(req, await tagsFor({ doc: doc as T, req }))
    return doc
  }
  return { afterChange: [afterChange], afterDelete: [afterDelete] }
}

/** afterChange hook for a global. */
export function revalidateGlobal(tags: string[]): GlobalAfterChangeHook {
  return ({ doc, req }) => {
    expireTags(req, tags)
    return doc
  }
}
