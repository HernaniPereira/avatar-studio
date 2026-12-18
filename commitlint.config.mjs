// Only PR titles are linted: with squash-only merges the PR title becomes the commit on main.
const config = { extends: ["@commitlint/config-conventional"] };

export default config;
