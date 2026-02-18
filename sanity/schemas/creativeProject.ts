import {defineType} from 'sanity'

export default defineType({
  name: 'creativeProject',
  title: 'Creative Project',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Digital Art', value: 'digital-art'},
          {title: 'Photography', value: 'photography'},
          {title: 'Music', value: 'music'},
          {title: 'Design', value: 'design'},
          {title: 'Gaming', value: 'gaming'},
          {title: 'Other', value: 'other'},
        ],
      },
    },
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
        },
      ],
    },
    {
      name: 'link',
      title: 'External Link',
      type: 'url',
      description: 'Link to full project or external resource',
    },
    {
      name: 'createdAt',
      title: 'Created At',
      type: 'datetime',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'images.0',
    },
  },
})

