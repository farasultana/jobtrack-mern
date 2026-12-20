# Candidate manual verification against MongoDB

Record actual result (Pass, Fail or Not run) after independently performing each check against a working MongoDB connection. Automated browser testing with a test-only repository is documented separately in INITIAL-VERIFICATION.md.

| Workflow | Steps | Expected | Actual |
|---|---|---|---|
| Start | Start server and frontend, open dashboard | Both load; no API error | Not run |
| Create | Add Example Company, Developer Intern, valid date | New application, total count increases | Not run |
| Read/persist | Reload browser tab | Created application remains | Not run |
| Update | Edit status to Interview, save | Status and counts update | Not run |
| Search | Search for Example Company | Matching record displayed | Not run |
| Filter | Select Interview | Matching status only | Not run |
| Validate | Attempt empty company or role | Form rejects missing required fields | Not run |
| Delete | Delete the record; confirm | Record disappears and count decreases | Not run |
| Cancel delete | Click Delete for another record, then cancel | Record stays unchanged | Not run |
| Database | Run npm run test:db | Real MongoDB CRUD test passes | Not run |
| API offline | Stop backend and refresh | Error and Retry shown | Not run |
| Mobile | Resize window to 400px | Form and applications are usable | Not run |

Record relevant actual bugs, fixes, and how you reproduced them. Do not mark an unperformed check as passed.
