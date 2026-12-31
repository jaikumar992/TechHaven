# Storefront checks

Run node tests/smoke.mjs against the local demo on port 3000 to check the public catalog, absence of private fields, disabled store mutations and enquiry validation.

Verify that desktop and mobile links stay in the seven views documented in README.md. Follow a category or brand into the filtered catalog, search for Pulse, open product details and follow the enquiry link to the showroom. Direct navigation to removed views such as /?page=checkout and /?page=admin should show a not-found response.
