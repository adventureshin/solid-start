# SolidStart

Everything you need to build a Solid project, powered by [`solid-start`](https://start.solidjs.com);

## Creating a project

```bash
# create a new project in the current directory
pnpm create solid@latest . 
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
pnpm dev
```

## Building

Solid apps are built with _presets_, which optimise your project for deployment to different environments.

By default, `npm build` will generate a Node app that you can run with `pnpm start`. To use a different preset, add it to the `devDependencies` in `package.json` and specify in your `app.config.js`.

## This project was created with the [Solid CLI](https://github.com/solidjs-community/solid-cli)


## Lint & Format

- webstorm plugins
    - Oxc (https://plugins.jetbrains.com/plugin/27061-oxc)


- bash
    ```bash
    pnpm add -D oxlint@latest
    pnpm add -D oxfmt @latest
    ```



