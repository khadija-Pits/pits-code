import type { Access, FieldAccess, Field } from 'payload'

type Role = 'admin' | 'editor'

const roleOf = (user: unknown): Role | undefined =>
  (user as { role?: Role } | null | undefined)?.role

/** Signed-in admin. */
export const isAdmin: Access = ({ req }) => roleOf(req.user) === 'admin'

/** Any signed-in staff member (admin or editor). */
export const isStaff: Access = ({ req }) => Boolean(req.user)

/** Anyone, including the public site and REST API. */
export const anyone: Access = () => true

/** Admins see everyone; editors only their own user record. */
export const adminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (roleOf(req.user) === 'admin') return true
  return { id: { equals: req.user.id } }
}

export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === 'admin'

/**
 * Makes every field in the list (rows and groups included) editable by admins
 * only. Used on Leads so editors can change the status and nothing else.
 */
export function adminOnlyUpdate(fields: Field[], except: string[] = []): Field[] {
  return fields.map((field) => {
    if (field.type === 'row' || field.type === 'collapsible') {
      return { ...field, fields: adminOnlyUpdate(field.fields, except) }
    }
    if ('name' in field && except.includes(field.name)) return field
    if (field.type === 'ui' || field.type === 'tabs') return field
    return { ...field, access: { ...field.access, update: isAdminField } } as Field
  })
}
