# Team photographs

Drop genuine portrait photos here (recommended 4:5 portrait, about 800 x 1000, JPG/WebP).

Then in `src/data/content.ts`, import each photo and add it to the `photos` object, e.g.

```ts
import asif from '../assets/team/asif.jpg';
const photos: Record<string, string> = { Asif: asif };
```

A team member without a photo automatically shows their initials, so photos can be added one at a time.
