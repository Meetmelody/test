// Example Sanity Studio configuration. Copy this folder into a Studio project or use these files directly.
import {defineConfig} from 'sanity'
import {deskTool} from 'sanity/desk'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'
import deskStructure from './deskStructure'

export default defineConfig({
  name: 'default',
  title: 'My Blog',

  // Replace with your project details
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'yourProjectId',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [deskTool({structure: deskStructure}), visionTool()],
  schema: { types: schemaTypes }
})
