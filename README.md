# repositorySetup

Fixture for qa-automation-tests `TC_95_E2E_RepositorySetupAddsIgnoreRules`. The test deletes and re-adds this
repository on Codacy, so the repository setup runs before its first analysis and turns the setup image's exclude
suggestions into ignore rules.

Expected setup rules: `lib/vendored-chart.js` (vendored in `.gitattributes`), `src/__snapshots__/**` and
`*.generated.*` (generated), and `test/**` for Lizard only. `node_modules/**` (a Codacy default) and
`test/fixtures/**` (fixtures) must not become rules. Don't change these files without updating the test.
