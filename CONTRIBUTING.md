# Adding a world

Any size and any genre is welcome: a single dungeon, a city, a sector of space. It does not have to be finished, as long as it is of use to another game master.

## What to send

One folder per world, named in lowercase with hyphens:

```
my-world/
  my-world.owf     the world, as one file
  LICENSE.md       its licence, its author, and its sources if it has any
  world.yaml, …    optional: the YAML folder the .owf file is made from
```

Send it as a pull request that also adds the world to [`worlds.json`](worlds.json): its folder as `id`, a `name`, a `description` of a sentence or two, its `licence`, and, if it should open somewhere else than where the world says, the id of that place as `start`. Then run `node .github/list.mjs`, which makes the table in the README from that list. Once the pull request is merged, the world is shown at [openworld.observer/worlds](https://openworld.observer/worlds).

If you don't use Git, [open an issue](https://github.com/openworld-format/worlds/issues/new) and attach your `.owf` file in a `.zip`, with the licence you choose.

## Before you send it

1. **Check it.** The validator must report no errors:

   ```sh
   npx openworld-validator my-world/my-world.owf
   ```

   If you include the YAML folder, make the `.owf` file from it, so that the two agree:

   ```sh
   npx openworld-validator my-world --out my-world/my-world.owf
   ```

   The same check runs on your pull request, which can only be merged once it passes.

2. **Look at it** in the [viewer](https://openworld.observer): "Open an .owf file".

## Licence

Choose one of these for your world, and say which in its `LICENSE.md`:

| Licence | What others must do |
|---|---|
| [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (suggested) | Credit you |
| [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Credit you, and share their version under the same licence |
| [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | Nothing |

Licences that forbid changes or commercial use (ND, NC) are not accepted: worlds here are meant to be adapted, by anyone.

## What you may send

**Only what you have the right to share.** By sending a world, you confirm that you wrote it, or that the licence of what it is based on allows you to publish it this way.

- **Not accepted:** published adventures and settings, or their maps and text, even reworded, unless their licence allows it. Owning the book does not give you that right.
- **Adaptations of openly licensed work are welcome.** Name the work, its authors and its licence in `LICENSE.md`, say what you changed, and respect its terms. Something based on a CC BY-SA work, for instance, has to be CC BY-SA too.
- **Names from the D&D rules:** creatures and items of the [System Reference Document](https://www.dndbeyond.com/srd) can be named, with the credit its licence asks for. [Brackenford's licence](https://github.com/openworld-format/spec/blob/main/examples/brackenford/LICENSE.md) has it. Creatures and places that are not in it are not open.
- **If you used AI** to write some of it, say so in `LICENSE.md`. What you may share does not change.
- Nothing hateful, and no sexual content. If a world has themes some tables avoid, say so in its description.

## Changing a world

Corrections are welcome as pull requests. For anything more than a correction, ask its author first in an issue, or add your version as a world of its own, with credit.

Ids never change once a world is published: people's notes and links point to them.

## If something here is yours

If a world uses your work without permission, [open an issue](https://github.com/openworld-format/worlds/issues/new) that names the world and the work. It will be taken down while we look into it.
