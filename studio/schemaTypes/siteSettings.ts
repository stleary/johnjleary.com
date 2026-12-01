import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 2,
      description: 'Used for meta/OG description',
    }),
    defineField({
      name: 'headerPhotos',
      title: 'Header Slideshow Photos',
      type: 'array',
      of: [{type: 'image', options: {hotspot: true}}],
    }),
    defineField({
      name: 'aboutText',
      title: 'About the Author',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'paintingsIntro',
      title: 'Paintings Introduction',
      type: 'text',
      rows: 4,
      description: 'Introductory text shown on the paintings overview page',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Site Settings'}
    },
  },
})
