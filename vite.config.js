import tailwindcss from '@tailwindcss/vite'
const repository=process.env.GITHUB_REPOSITORY?.split('/')[1]
const owner=process.env.GITHUB_REPOSITORY?.split('/')[0]
const base=repository&&repository!==`${owner}.github.io`?`/${repository}/`:'/'
export default {base,plugins:[tailwindcss()]}
