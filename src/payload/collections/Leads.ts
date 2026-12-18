import type { CollectionConfig, Field } from 'payload'

import { deviceTypes } from '@/lib/devices'

import { adminOnlyUpdate, isAdmin, isStaff } from '../access'

const fields: Field[] = [
  {
    name: 'status',
    type: 'select',
    required: true,
    defaultValue: 'new',
    index: true,
    options: [
      { label: 'New', value: 'new' },
      { label: 'Contacted', value: 'contacted' },
      { label: 'Closed', value: 'closed' },
    ],
    admin: { position: 'sidebar' },
  },
  { name: 'name', type: 'text', admin: { hidden: true } },
  {
    type: 'row',
    fields: [
      { name: 'firstName', type: 'text', required: true },
      { name: 'lastName', type: 'text', required: true },
    ],
  },
  {
    type: 'row',
    fields: [
      { name: 'email', type: 'email', required: true },
      { name: 'phone', type: 'text', required: true },
    ],
  },
  {
    type: 'row',
    fields: [
      { name: 'company', type: 'text' },
      {
        name: 'device',
        type: 'select',
        required: true,
        options: deviceTypes.map((d) => ({ label: d.label, value: d.value })),
      },
    ],
  },
  { name: 'message', type: 'textarea', required: true },
  {
    name: 'sourcePage',
    type: 'text',
    admin: { position: 'sidebar', description: 'Page the form was sent from.' },
  },
  {
    name: 'emailStatus',
    type: 'select',
    defaultValue: 'pending',
    options: [
      { label: 'Pending', value: 'pending' },
      { label: 'Sent', value: 'sent' },
      { label: 'Mocked (no Resend key)', value: 'mocked' },
      { label: 'Failed', value: 'failed' },
    ],
    admin: { position: 'sidebar', readOnly: true },
  },
  { name: 'emailError', type: 'text', admin: { position: 'sidebar', readOnly: true } },
  {
    name: 'utm',
    type: 'group',
    admin: { position: 'sidebar' },
    fields: [
      { name: 'source', type: 'text' },
      { name: 'medium', type: 'text' },
      { name: 'campaign', type: 'text' },
    ],
  },
  { name: 'site', type: 'text', defaultValue: 'com', admin: { position: 'sidebar', readOnly: true } },
]

export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'phone', 'device', 'status', 'createdAt'],
    listSearchableFields: ['name', 'email', 'phone', 'company'],
    group: 'Leads',
    components: {
      beforeListTable: ['@/payload/admin/LeadStatusTabs#LeadStatusTabs'],
    },
  },
  defaultSort: '-createdAt',
  // Leads are created only by the website form (server-side, Local API).
  access: {
    read: isStaff,
    create: isAdmin,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const name = [data.firstName, data.lastName].filter(Boolean).join(' ').trim()
        return name ? { ...data, name } : data
      },
    ],
  },
  // Editors may change the status only.
  fields: adminOnlyUpdate(fields, ['status']),
}
