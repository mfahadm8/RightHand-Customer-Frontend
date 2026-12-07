# Contract fixtures (spec 0015)

Real response bodies of `GET /public/listings/{slug}`, produced by the backend's own API tests
(backend repo, branch `feat/public-listing`, commit `4beb577`, helpers `create` and `get` in
`tests/api/test_public_listing_api.py`). Fake tenant data only ("Business A", number of zeros).
`docs/openapi/public.json` is the matching OpenAPI snapshot. Refresh both together when the
backend contract changes; `src/api/publicListing.contract.test.ts` checks them against the parser.
