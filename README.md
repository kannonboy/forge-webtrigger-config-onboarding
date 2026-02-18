# Forge Webtrigger Config Onboarding Example

A simple example Confluence Forge app that generates a webtrigger URL and displays it on a [globalSettings](https://developer.atlassian.com/platform/forge/manifest-reference/modules/confluence-global-settings/) page. The settings page also has the `useAsGetStarted` property set so that an administrator is redirected to it immediately after installing the app.

## Requirements

See [Set up Forge](https://developer.atlassian.com/platform/forge/set-up-forge/) for instructions to get set up.

## Quick start

- Modify your app frontend by editing the `src/frontend/index.jsx` file.

- Modify your app backend by editing the `src/resolvers/index.js` file to define resolver functions. See [Forge resolvers](https://developer.atlassian.com/platform/forge/runtime-reference/custom-ui-resolver/) for documentation on resolver functions.

- Build and deploy your app by running:
```
forge deploy
```

- Install your app in an Atlassian site by running:
```
forge install
```

- Develop your app by running `forge tunnel` to proxy invocations locally:
```
forge tunnel
```

### Notes
- Use the `forge deploy` command when you want to persist code changes.
- Use the `forge install` command when you want to install the app on a new site.
- Once the app is installed on a site, the site picks up the new app changes you deploy without needing to rerun the install command.

## License

This project is licensed under the Apache License 2.0. See the [LICENSE](LICENSE) file for details.

