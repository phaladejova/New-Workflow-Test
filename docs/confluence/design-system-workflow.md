# Design system workflow: Figma, Cursor, GitHub, and Storybook

Page for Confluence. Paste the body into a new page. Each diagram is Mermaid. In Confluence, insert a Mermaid macro and paste the diagram on its own.

This page describes the workflow used for the Allplan 2028 UI Library in this repository:

- Figma file: [Allplan 2028 UI Library — Tokens](https://www.figma.com/design/xDwAzoyEni1cp2iUa51n41/Allplan-2028-UI-Library---Tokens)
- GitHub: [phaladejova/New-Workflow-Test](https://github.com/phaladejova/New-Workflow-Test)
- Published Storybook for `main`: [https://main--6b06ed86f5a4b6142ed7ee95.chromatic.com](https://main--6b06ed86f5a4b6142ed7ee95.chromatic.com)

The components already on this path are the primary, secondary, and tertiary buttons, the toggle switch, and a WPF library for the primary button.

## What this workflow is for

A Figma component is the design. GitHub `main` is the implementation. Storybook is the place both sides review it. An AI agent in Cursor does the translation when a designer passes a Figma link that includes a `node-id`.

The point is not to generate a one-off screen. The point is to keep one contract as the library grows:

- Figma variables become named tokens.
- Figma component properties become code properties and Storybook controls.
- One story represents the component. Variants are controls, not a new file for every state.
- A push to GitHub publishes the preview that Figma can embed.

## How this future-proofs the Figma design system

The library stays durable when a token, a size, or a platform changes, because the names do not change with the tooling.

**Variables are the API.** Each value in `src/styles/tokens.css` and in `wpf/Allplan.Wpf/Tokens/DesignTokens.xaml` is commented with the Figma variable path, for example `color/background/button/primary/enabled`. Web and WPF read the same names. A color change in Figma is a value change in those files, not a hunt through components.

**Properties are the variants.** Primary button size, state, and icon order are properties of one control. The toggle’s size, state, and checked value work the same way. Adding Hovered did not create a second component. The next state is another property value.

**The preview follows `main`.** Storybook is published on every push. Figma should embed the stable address `https://main--6b06ed86f5a4b6142ed7ee95.chromatic.com`, plus the story path. A one-build address such as `…-vflasttejb.chromatic.com` is frozen on that publish and will not pick up the next change.

**The agent skill is the memory.** `.cursor/skills/figma-cursor-storybook/SKILL.md` tells the next agent which files to match, which story shape to keep, and which mistakes not to repeat. The convention survives a new chat.

## How to prepare the system for AI agents

An agent is reliable when the design file and the repository already agree. Prepare these before asking an agent to implement a component.

1. **Pass a node link, not a page link.** The URL must contain `node-id`. The agent converts `node-id=12899-21613` to node `12899:21613` and reads that component only.
2. **Build components with properties.** Size, state, type, and order should be component properties in Figma. The agent maps those properties to code props and to Storybook controls.
3. **Bind fills, type, and spacing to variables.** The agent copies the variable the node actually uses, even when the name is surprising. The tertiary label uses the secondary text variable because that is what Figma binds.
4. **Keep one component folder.** `src/components/<Name>/` holds the component, its CSS, its story, and its icons. Tokens stay in `src/styles/tokens.css`. Do not invent a second styling system. Do not add Tailwind.
5. **Keep one story for a property-driven component.** Primary button and toggle switch expose every variant in Controls. The sidebar stays one story per component. Secondary and tertiary still use a named story for their single shipped variant.
6. **Store the Chromatic token as a GitHub secret** named `CHROMATIC_PROJECT_TOKEN`. Never commit it and never paste it into a prompt.
7. **Leave the workflow file where GitHub runs it:** `.github/workflows/chromatic.yml`. A file named `Chromatic` at the repository root does not run.
8. **Optional next step: Figma Code Connect.** The primary button and the toggle are not mapped to code yet. Mapping them lets an agent reuse the existing control instead of generating a new one. Until that exists, the agent follows the folder pattern above.

Ask the agent with the component link and the outcome, for example: implement this node, push the variables to `main`, and show it as a single Storybook story.

## How this helps designer and developer handoff

The handoff object is a link plus a published story, not a screenshot in a ticket.

| Step | Designer | Developer or agent |
| --- | --- | --- |
| Specify | Selects the Figma component and copies the link with `node-id` | Reads the variables, variants, and icons from that node |
| Build | Reviews the result on GitHub `main` | Adds tokens, the component, and one story, then pushes to `main` |
| Review | Opens Storybook and switches size, state, and order in Controls | Compares the rendered box with the Figma frame |
| Stay current | Embeds the stable Storybook URL in Figma with Storybook Connect | The GitHub Action republishes that URL after each push |
| Second platform | Uses the same property names | WPF reads `wpf/Allplan.Wpf`, with the same tokens in `DesignTokens.xaml` |

Designers do not need to read the component source to see every state. Developers do not need a separate redline for each variant, because the variant is a property on the same control. When the implementation drifts, the embedded preview in Figma and the file in GitHub are the same publish.

## The tools

**Figma** is the design source. Components, variables, and variants live in the Allplan 2028 UI Library file. A node link is the request. Storybook Connect can show the live implementation inside the component.

**Cursor, or another coding agent,** reads that node and writes the repository. It is useful only when the file layout and the agent skill already exist. The agent in this workflow commits to `main`, because that is the branch designers open.

**GitHub** is the source of truth for code, tokens, stories, and the WPF library. It also runs the publish. Every push, on any branch, starts the Chromatic workflow. The Actions tab has a manual Run workflow button. Visual changes do not fail the check.

**Storybook** is the review surface. `npm run storybook` serves it at `http://127.0.0.1:6006/` on the machine that started it. A browser on another computer cannot open that address. Use the published Storybook, or the forwarded port of the machine that is running it. Controls on a story are how a designer inspects variants without a new page for each one.

**Chromatic** hosts that Storybook. It is the bridge from GitHub to the URL embedded in Figma. The project token stays in the GitHub secret `CHROMATIC_PROJECT_TOKEN`.

## The workflow

```mermaid
flowchart LR
  figma[Figma component and variables]
  agent[Cursor agent]
  github[GitHub main]
  action[GitHub Action]
  storybook[Published Storybook]
  embed[Preview inside Figma]

  figma -->|node link| agent
  agent -->|tokens, component, one story| github
  github -->|every push| action
  action --> storybook
  storybook -->|stable main URL| embed
```

```mermaid
sequenceDiagram
  participant Designer
  participant Figma
  participant Agent
  participant GitHub
  participant Storybook
  Designer->>Figma: Copy the component link with node-id
  Designer->>Agent: Implement this component on main
  Agent->>Figma: Read variables, variants, and icons
  Agent->>GitHub: Commit tokens, component, and one story
  GitHub->>Storybook: Publish on push
  Designer->>Storybook: Check variants in Controls
  Designer->>Figma: Embed the main Storybook URL
```

```mermaid
flowchart TB
  subgraph keep [Keep stable as the library grows]
    variables[Figma variable names]
    properties[Component properties]
    story[One story and its Controls]
    skill[Agent skill in the repo]
  end
  subgraph each [Change for each new component]
    code[Component code]
    values[New token values]
    icons[Icons for that component]
  end
  variables --> values
  properties --> story
  properties --> code
  skill --> code
  skill --> story
```

## What is already in the repository

| Piece | Where it lives |
| --- | --- |
| Web components | `src/components/ButtonPrimary`, `ButtonSecondary`, `ButtonTertiary`, `ToggleSwitch` |
| Web tokens | `src/styles/tokens.css` |
| Stories | Next to each component. Primary and the toggle are a single story with Controls |
| Publish workflow | `.github/workflows/chromatic.yml` |
| Agent instructions | `.cursor/skills/figma-cursor-storybook/SKILL.md` |
| WPF control and tokens | `wpf/Allplan.Wpf` |
| WPF sample window | `wpf/Allplan.Wpf.Gallery` |

Primary button story, after publish:

`https://main--6b06ed86f5a4b6142ed7ee95.chromatic.com/?path=/story/button-primary--primary`

Toggle story:

`https://main--6b06ed86f5a4b6142ed7ee95.chromatic.com/?path=/story/toggle-switch--switch`

## Rules that keep the next change small

- Push the work designers review to `main`.
- Add a token only when Figma introduces a new variable. Reuse a token that already has that name.
- Do not create a story per state for the primary button or the toggle. Put those states in Controls.
- Do not commit the Chromatic token.
- Do not point Figma at localhost or at a one-build Chromatic URL.
- Download icons into the component. Do not leave temporary Figma asset links in the code.
