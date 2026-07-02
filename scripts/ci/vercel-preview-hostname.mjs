#!/usr/bin/env node
/**
 * Print the Vercel branch-preview hostname for a project + git branch.
 * Keep in sync with `test/acceptance-test/support/vercel-preview-url.ts`.
 *
 * Usage: node scripts/ci/vercel-preview-hostname.mjs <projectName> <branch>
 */
import { createHash } from 'node:crypto'

function slugifyGitBranchForVercel(branch) {
  return branch
    .trim()
    .toLowerCase()
    .replace(/\//g, '-')
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function buildVercelBranchPreviewHostname(projectName, branch) {
  const branchSlug = slugifyGitBranchForVercel(branch)
  const deploymentName = `${projectName}-git-${branchSlug}`

  if (deploymentName.length <= 63) {
    return deploymentName
  }

  const hash = createHash('sha256')
    .update(`git-${branch}${projectName}`)
    .digest('hex')
    .slice(0, 6)
  const suffix = `-${hash}`

  return `${deploymentName.slice(0, 63 - suffix.length)}${suffix}`
}

const projectName = process.argv[2]
const branch = process.argv[3]

if (!projectName || !branch) {
  console.error('Usage: vercel-preview-hostname.mjs <projectName> <branch>')
  process.exit(1)
}

process.stdout.write(buildVercelBranchPreviewHostname(projectName, branch))
