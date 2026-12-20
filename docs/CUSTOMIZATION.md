# Customization

## Branding

Edit `src/config/branding.ts`:

- `productName`
- `shortName`
- `logoText`
- `primaryColor`
- `accentColor`
- `sidebarColor`
- `fontFamily`
- `defaultTheme`
- demo credentials

`applyBranding()` writes those values onto CSS variables at startup.

## Navigation

Edit `src/config/navigation.ts` to add, remove, or reorder sidebar items. Keep route paths in sync with `src/config/routes.tsx`.

## Theme tokens

Light and dark tokens live in `src/index.css`. Change background, surface, border, and text variables there.

## Mock data

Replace seed records in `src/data/mock.ts`. Runtime edits persist under the `nexora-data` LocalStorage key. Use **Settings → Account → Reset demo data** to restore the seed.
