const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mf_authentication',

  exposes: {
    './Component': './src/app/app.ts',
    './Login': './src/app/login/login.ts',
    './Signup': './src/app/signup/signup.ts',
    './ResetPassword': './src/app/reset-password/reset-password.ts',
    './ForgotPassword': './src/app/forgot-password/forgot-password.ts',
    './ConfirmEmail': './src/app/confirm-email/confirm-email.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Add further packages you don't need at runtime
  ],

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0

  features: {
    // New feature for more performance and avoiding
    // issues with node libs. Comment this out to
    // get the traditional behavior:
    ignoreUnusedDeps: true,
  },
});
