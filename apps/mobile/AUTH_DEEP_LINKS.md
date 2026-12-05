# Mobile Supabase authentication links

The mobile app declares the custom URL scheme `smspro` in `app.json` and handles the callback:

```text
smspro://auth/callback
```

## Supabase Dashboard

In the `sms-pro-dev` project, open **Authentication → URL Configuration** and set:

- **Site URL:** `smspro://auth/callback`
- **Additional Redirect URLs:** `smspro://auth/callback`

The Site URL is the default destination used by invitations sent from the Supabase Dashboard. Keep the invite email template link pointed at `{{ .ConfirmationURL }}`; Supabase verifies the invite and then redirects to the configured callback.

## App behavior

- Invite and recovery links open the installed app through the `smspro` scheme.
- The app parses the access and refresh tokens from the callback and stores the Supabase session in Expo SecureStore.
- Invite and recovery flows show a screen to enter and confirm a new password.
- The login screen's password reset action sends a recovery email with the callback above.

A new Android build is required before this works on devices. The previous APK does not contain the deep-link handler.
