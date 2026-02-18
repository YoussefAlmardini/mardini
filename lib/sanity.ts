import {createClient} from 'next-sanity'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

// Validate projectId is set
if (!projectId || projectId === 'your_project_id_here') {
  console.error(
    '\n⚠️  SANITY PROJECT ID NOT SET!\n\n' +
    'Please follow these steps:\n' +
    '1. Go to https://www.sanity.io/ and create a free account\n' +
    '2. Create a new project\n' +
    '3. Copy your Project ID\n' +
    '4. Open .env.local and replace "your_project_id_here" with your actual Project ID\n' +
    '5. Restart the dev server\n'
  )
}

export const client = createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // Set to true in production for better performance
})

