# Firestore Promo Data Structure

## Collection: `promos`

Each document represents one promotional offer. To update prices or dates,
just edit the document in the Firebase Console — **no redeployment needed**.

### Document fields

| Field               | Type             | Description                      |
| ------------------- | ---------------- | -------------------------------- |
| `order`             | number           | Sort order (1 = first)           |
| `active`            | boolean          | Set to `false` to hide from site |
| `title`             | string           | Promo headline                   |
| `subtitle`          | string           | Tagline / short description      |
| `dates`             | string           | e.g. `"8 – 9 August 2026"`       |
| `venue`             | string           | Full venue address               |
| `earlyBirdPrice`    | string           | e.g. `"R5 950"`                  |
| `standardPrice`     | string           | e.g. `"R6 550"`                  |
| `earlyBirdDeadline` | string           | e.g. `"5 July 2026"`             |
| `depositDeadline`   | string           | e.g. `"15 July 2026"`            |
| `depositPercent`    | number           | e.g. `50`                        |
| `includes`          | array of strings | What's included                  |
| `excludes`          | string           | What's excluded                  |

### Example document (JSON)

```json
{
  "order": 1,
  "active": true,
  "title": "Overcoming Self-Limitations Retreat",
  "subtitle": "Release Limiting Beliefs. Reclaim Your Power. Redesign Your Future.",
  "dates": "8 – 9 August 2026",
  "venue": "The Venue Country Lodge and Spa, R512 Pelindaba Rd, Hartbeespoort, Broederstroom, 0216",
  "earlyBirdPrice": "R5 950",
  "standardPrice": "R6 550",
  "earlyBirdDeadline": "5 July 2026",
  "depositDeadline": "15 July 2026",
  "depositPercent": 50,
  "includes": [
    "Transformational Workshop",
    "2 Nights Accommodation (PPS)",
    "Meals",
    "Access to 4 Expert Coaches",
    "Spa treatment: Massage",
    "1 Coaching Session post Retreat",
    "1 Follow-Up Workshop Post Retreat",
    "Exclusive Goodie Bag",
    "Fun, Laughter and Networking"
  ],
  "excludes": "Excludes transportation and drinks"
}
```

> To add a new promo, create a new document. To remove one from the site, set `active: false`.
