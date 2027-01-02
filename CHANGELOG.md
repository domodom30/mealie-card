## [4.7.0] - 2027-01-02

### ✨ New Features

- **Recipe dialog content** — New `recipe_details` option on both cards to choose what the recipe dialog shows, independently of the card: keep compact cards and open a complete recipe. It can be set in the visual editor, under *Opening recipes* (#126).
- **Recipe dialog layout** — New `recipe_layout` option on both cards to arrange the recipe dialog: place each detail below or next to the image, in the left or right column, or at full width, and choose the order. The image size and position, the sections folded when opening and the content width can also be set. Everything is available in the visual editor, with a button to restore the default layout.
- **Nutrition facts** — The recipe dialog shows the nutrition facts stored in Mealie. Requires Home Assistant 2026.10 or later.
- **Recipe notes** — The recipe dialog shows the notes of a recipe. A note linked to a step is displayed with this step, including in cooking mode. Requires Home Assistant 2026.10 or later.
- **Shopping lists without an extra component** — Recipes and meal plans can be added to a shopping list with the Mealie integration bundled with Home Assistant. Only the selected ingredients are added, and retrying after a failure no longer adds items twice.
- **Live shopping list** — The shopping list card follows the changes reported by the integration, including renamed items. Since Home Assistant 2026.6, it is also suggested when you pick a Mealie list in the card picker.
- **Accessible ratings** — Recipes can be rated with the keyboard (arrow keys, then Enter), and ratings are described to screen readers.
- **Retry button** — A card that failed to load offers a *Retry* button, and reloads when it becomes visible again.

### 🔄 Changed

- **Recipe grid** — The grid now goes through 3 and 4 columns instead of jumping from 2 to 5, so that recipes stay readable on medium widths.
- **New recipe cards are paginated** — Recipe cards added from the card picker show 24 recipes per page. Existing cards are unchanged.
- **Recipe yield** — The recipe dialog always shows the yield of a recipe without a number of servings, next to the ingredients title, unless `show_servings` is turned off in `recipe_details`.
- **Ingredients column** — The ingredients of the recipe dialog still scroll on their own on wide screens, without showing a scrollbar.
- **Recipe dialog header** — The rating is now below the image, and only the description is next to it. Tags and the source link are shown below.
- **No external request in the editor** — The support link uses a local icon and a translated label instead of a remote image.

### 🐛 Bug Fixes

- **Cooking timers** — Timers keep running and ring on time while you browse other Home Assistant pages, and are shown again when you come back to the card.
- **Durations** — Compact forms (*1h30*), mixed numbers, fractions and seconds are read correctly in recipe times and step timers. The step duration set in Mealie is suggested as a timer.
- **Quantities** — Plurals, fractions and small quantities follow the Mealie rules.
- **Recipe updates** — New recipes are detected whatever the Home Assistant language, and recipes marked as favorite from another card appear in favorites-only cards.
- **Recipe images** — A failed image no longer hides the image of the next recipe.
- **Missing favorites support** — A favorites-only card tells when the integration does not provide favorites.
- **Days shown** — The meal plan editor reports an invalid day range instead of silently showing today.
- **Search field** — The search bar is displayed even when Home Assistant loads its component after the card.

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `recipe_details` | Both | - | Details shown in the recipe dialog; see the README for the available keys |
| `recipe_layout` | Both | - | Arrangement and appearance of the recipe dialog; see the README for the available keys |

---

## [4.6.1] - 2027-01-01

### 🐛 Bug Fixes

- **Recipe dialog ingredients** — On wide screens, the ingredients column now stays visible while you scroll through the steps. A long list of ingredients scrolls on its own, below its title and the servings control.

---

## [4.6.0] - 2027-01-01

### ✨ New Features

- **Redesigned recipe dialog** — The recipe dialog has a new layout that makes better use of the available space:
  - On wide screens, the image sits next to the description, rating and tags, and the ingredients are shown in a column to the left of the steps. On narrow screens, everything stacks in a single column.
  - Preparation, cooking and total times are displayed as chips.
  - Steps are numbered, with their title on a separate line.
  - Ingredients and steps are always visible, instead of being in collapsible panels, and the servings control is in the header of the ingredients.
  - The content width is capped at 1200 px and can be changed with the `--mealie-dialog-content-max-width` theme variable.
- **Ingredient notes** — The notes of an ingredient are now shown in parentheses, for example *200 g flour (sifted)*, in the recipe dialog and in cooking mode.

---

## [4.5.0] - 2026-12-15

### ✨ New Features

- **Day header format** — New `day_header_format` option on the meal plan card to shorten the day headers, which could wrap in narrow columns and misalign the days shown side by side: `long` (*Sunday, December 13*, the default), `short` (*Sunday, Dec 13*) or `weekday` (*Today*, *Tomorrow*, then the weekday only). It can be set in the *Layout* panel of the visual editor (#119).

## [4.4.1] - 2026-11-15

### 🔄 Changed

- **Collapsible recipe filters** — The category and tag filter chips no longer push the recipes down when there are many of them. They are now collapsed behind a filter button in the toolbar of the recipe card, with a badge showing how many filters are active. While collapsed, only the selected chips stay visible, followed by a *Clear filters* link; the button expands the full list (#105).

### 🐛 Bug Fixes

- **Recipe dialog image** — On wide screens and landscape tablets, the recipe image no longer fills the whole dialog: it is shown whole, without cropping, centred and limited to a height that adapts to the screen (160–320 px). It is loaded in full resolution instead of a blurry thumbnail, and the meal plan dialog uses the same layout. The maximum height can be set with the `--mealie-dialog-image-height` theme variable (#105).
- **Button size warning** — Dialog and cooking mode buttons use `size="s"` instead of the deprecated `size="small"`, which Home Assistant flags as removed in its next major version.

## [4.4.0] - 2026-11-12

### ✨ New Features

- **Ingredients to a shopping list** — In the recipe dialog, check the missing ingredients and add them to a Mealie shopping list in one go, with quantities scaled to the selected servings. Uses `default_shopping_list_id` when set, otherwise a list selector. Works through the Mealie todo entities, without the `add_recipe_to_shopping_list` service.
- **Ingredient checklist in cooking mode** — Ingredients can be checked off as they are used, and an *All ingredients* panel shows how many are already checked.
- **Timers that survive the dialog** — Cooking timers keep running when the recipe dialog is closed and are shown at the top of the card until dismissed. A short alarm now plays at the end of a timer, in addition to the notification and the vibration.
- **Timer alarm on a speaker** — New `timer_done_action` option on both cards: a Home Assistant action (TTS on a speaker, sound file, phone notification…) runs when a cooking timer ends. In its data, `{timer}` is replaced by the duration in words (*5 seconds*, *1 hour 30 minutes*) so that a speaker reads it correctly, `{label}` by the timer name shown on the card, `{step}` by the step number and `{recipe}` by the recipe name. Set it in the new *Timers* panel of the visual editor.
- **Cooking mode on tablets** — Swipe left or right to change step, and adjust the servings without leaving cooking mode.
- **Tags and categories** — New `show_categories` and `show_tags` options on both cards to display the categories and/or tags of each recipe, also shown in the recipe dialog.
- **Recipe filters** — New `show_category_filters` and `show_tag_filters` options on the recipe card: the categories and/or tags of the loaded recipes become chips, and selecting chips keeps only the recipes that have all of them.
- **Recipe sorting** — New `sort_by` option on the recipe card: Mealie order, name, rating or random (shuffled once per load).
- **Recipe pagination** — New `page_size` option on the recipe card: every recipe is loaded and shown page by page, with previous / next buttons and a *1–12 / 110* counter. Search, filters, sorting and *surprise me* apply to all recipes, and the card goes back to the first page when they change. `0` (default) keeps the current behaviour.
- **Surprise me** — New `show_surprise_button` option on the recipe card: a dice button opens a random recipe among the ones displayed, filters included.
- **Meal plan navigation** — New `show_navigation` option on the meal card: previous / next buttons browse the meal plan by periods of the size set in `day_offset`, with a button to come back to today.
- **Whole meal plan to shopping list** — New `show_plan_shopping_button` option on the meal card: adds every recipe of the displayed days to a shopping list in one go, with the possibility to leave some out. A recipe planned twice is added twice. Requires the `add_recipe_to_shopping_list` service.
- **Replace the recipe of a meal** — The *edit meal plan entry* dialog can now swap the planned recipe for another one, using the same recipe search as *add recipe*.
- **Recipe source** — The recipe dialog links to the original page of the recipe when Mealie knows it.

### 🐛 Bug Fixes

- **Recipe times** — Preparation, cooking and total times are displayed again with recent versions of the Mealie integration, which return them in seconds (`prep_time_seconds`, `perform_time_seconds`, `total_time_seconds`) instead of text. The text fields are still read when present.
- **Yield** — `show_servings` now also displays the recipe yield (for example *45 cookies*), as the README already stated. When the yield states the same number as the servings (*2* and *2 people*), only the yield is shown.
- **Edit meal plan** — Changing the recipe of an entry, announced in the README, is now actually possible.

### 📚 Documentation

- **New options and features** — The README documents the new options, the cooking mode improvements, and lists the features that need new services in the Home Assistant Mealie integration (nutrition, cookbooks, marking a recipe as cooked, voice, AI import).

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `show_categories` | Both | `false` | Show recipe categories |
| `show_tags` | Both | `false` | Show recipe tags |
| `show_category_filters` | Recipe | `false` | Show category filter chips |
| `show_tag_filters` | Recipe | `false` | Show tag filter chips |
| `sort_by` | Recipe | `none` | Recipe order: `none`, `name`, `rating` or `random` |
| `page_size` | Recipe | `0` | Recipes per page; `0` disables pagination |
| `show_surprise_button` | Recipe | `false` | Show the button that opens a random recipe |
| `show_navigation` | Meal | `false` | Show the previous / next period bar |
| `show_plan_shopping_button` | Meal | `false` | Show the button that adds the displayed meal plan to a shopping list |
| `timer_done_action` | Both | - | Home Assistant action run when a cooking timer ends |

---

## [4.3.0] - 2026-11-07

### ✨ New Features

- **Cooking mode** — The recipe dialog gets a chef hat button that switches to a step-by-step view: one instruction at a time with *Previous* / *Next* buttons and arrow-key navigation, the ingredients linked to the step (scaled to the selected servings), timers detected in the step text or added by hand, and a screen kept awake through the Screen Wake Lock API (HTTPS only). Everything runs in the browser with the Home Assistant Mealie integration, no extra component needed.

  <img src="https://raw.githubusercontent.com/domodom30/mealie-card/main/images/mealie-cook-mode.gif" width="800" alt="Cooking mode: opening a recipe, starting a timer on the step, the timer alert, then moving between steps">

- **Shopping list card** — New `custom:mealie-shopping-list-card` built on the `todo` entities of the Mealie integration: check and uncheck items, add an item, remove one, and clear the completed items from a collapsible section. Changes are applied optimistically and the card refreshes when a recipe is added to the list from the other cards.

### 🐛 Bug Fixes

- **Theme variables** — The remaining hard-coded colors and sizes of the cards now use the Home Assistant CSS variables.

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `entity` | Shopping list | First Mealie `todo` entity | Shopping list to display |
| `title` | Shopping list | List name | Card title |
| `show_add_item` | Shopping list | `true` | Show the add item field |
| `show_completed` | Shopping list | `true` | Show the completed items and the clear button |

---

## [4.2.0] - 2026-10-13

### ✨ New Features

- **Tap, double tap and long press on recipes** ([#86](https://github.com/domodom30/mealie-card/issues/86)) — Recipes and meals can now be opened or acted upon directly, without aiming for the small ⋮ button, which makes the cards much easier to use on tablets. Each gesture is set in the visual editor (*Recipe actions* panel) or in YAML:
  - **Recipe card** — tap opens the recipe, long press opens *add to meal plan*, double tap does nothing by default. Available actions: *view recipe*, *add to meal plan*, *add to shopping list* or nothing.
  - **Meal card** — tap opens the recipe, long press opens *edit meal plan entry*, double tap does nothing by default. Available actions: *view recipe*, *add to shopping list*, *edit meal plan entry*, *delete from meal plan* (with confirmation) or nothing. Notes without a recipe only support edit and delete.
  - *View recipe* follows the `recipe_view` option (dialog, embedded Mealie view or new tab).
- **Hide the ⋮ menu** — New `show_recipe_menu` option on both cards to hide the ⋮ button of each recipe and rely on gestures only. The keyboard only triggers the tap action, so keep the menu if the other actions must stay reachable without a pointer.
- **Choose the recipe card menu items** — Like the meal card, the recipe card can now hide *view recipe*, *add to meal plan* and *add to shopping list* from its ⋮ menu.
- **Reorganized editor** — The *Recipe actions* panel of both editors now holds the three gestures (tap, double tap, long press), followed by a nested *⋮ menu* panel with the menu button and its items. Items are greyed out when the menu is hidden or when the Mealie integration does not provide the matching service.

### ⚠️ Behavior Changes

- **Tapping a recipe now opens it** — Until now, tapping a recipe or a meal outside the ⋮ button did nothing. Set `recipe_tap_action: none` (and `recipe_hold_action: none`) to keep the previous behavior.
- **Gestures do not depend on the menu options** — `show_recipe_menu` and the `show_*_button` options only control the ⋮ menu. An action hidden from the menu can still be assigned to a gesture.

### 📚 Documentation

- **Gestures and ⋮ menu** — The README documents the new options of both cards in the configuration examples and option tables.

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `recipe_tap_action` | Both | `view_recipe` | Action when tapping a recipe or a meal. `none` disables it |
| `recipe_double_tap_action` | Both | `none` | Action when double-tapping a recipe or a meal |
| `recipe_hold_action` | Both | `add_to_mealplan` (recipe card), `edit_mealplan` (meal card) | Action when long-pressing a recipe or a meal (500 ms) |
| `show_recipe_menu` | Both | `true` | Show the ⋮ menu button on each recipe |
| `show_view_recipe_button` | Recipe | `true` | Show *view recipe* in the ⋮ menu (already available on the meal card) |
| `show_add_to_mealplan_button` | Recipe | `true` | Show *add to meal plan* in the ⋮ menu |
| `show_shopping_list_button` | Recipe | `true` | Show *add to shopping list* in the ⋮ menu (already available on the meal card) |

### ☕ Support

You can support its development with a donation — it helps keep the cards maintained and add new features. Thank you! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Appui, double appui et appui long sur les recettes** ([#86](https://github.com/domodom30/mealie-card/issues/86)) — Les recettes et les repas s'ouvrent ou s'utilisent désormais directement, sans viser le petit bouton ⋮, ce qui rend les cartes bien plus pratiques sur tablette. Chaque geste se règle dans l'éditeur visuel (panneau *Actions sur les recettes*) ou en YAML :
  - **Carte recettes** — l'appui ouvre la recette, l'appui long ouvre *ajouter au planning*, le double appui ne fait rien par défaut. Actions disponibles : *voir la recette*, *ajouter au planning*, *ajouter à la liste de courses* ou rien.
  - **Carte planning** — l'appui ouvre la recette, l'appui long ouvre *modifier l'entrée du planning*, le double appui ne fait rien par défaut. Actions disponibles : *voir la recette*, *ajouter à la liste de courses*, *modifier l'entrée du planning*, *supprimer du planning* (avec confirmation) ou rien. Les notes sans recette n'acceptent que la modification et la suppression.
  - *Voir la recette* respecte l'option `recipe_view` (dialogue, vue Mealie intégrée ou nouvel onglet).
- **Masquer le menu ⋮** — Nouvelle option `show_recipe_menu` sur les deux cartes pour masquer le bouton ⋮ de chaque recette et n'utiliser que les gestes. Le clavier ne déclenche que l'action d'appui : gardez le menu si les autres actions doivent rester accessibles sans pointeur.
- **Choisir les entrées du menu de la carte recettes** — Comme la carte planning, la carte recettes peut désormais masquer *voir la recette*, *ajouter au planning* et *ajouter à la liste de courses* de son menu ⋮.
- **Éditeur réorganisé** — Le panneau *Actions sur les recettes* des deux éditeurs regroupe les trois gestes (appui, double appui, appui long), suivis d'un panneau imbriqué *Menu ⋮* avec le bouton du menu et ses entrées. Les entrées sont grisées quand le menu est masqué ou quand l'intégration Mealie ne fournit pas le service correspondant.

### ⚠️ Changements de comportement

- **Un appui sur une recette l'ouvre désormais** — Jusqu'ici, appuyer sur une recette ou un repas en dehors du bouton ⋮ ne faisait rien. Réglez `recipe_tap_action: none` (et `recipe_hold_action: none`) pour retrouver l'ancien comportement.
- **Les gestes ne dépendent pas des options du menu** — `show_recipe_menu` et les options `show_*_button` ne règlent que le menu ⋮. Une action masquée du menu peut quand même être associée à un geste.

### 📚 Documentation

- **Gestes et menu ⋮** — Le README documente les nouvelles options des deux cartes dans les exemples de configuration et les tableaux d'options.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
| -------- | ------- | -------- | ------------- |
| `recipe_tap_action` | Les deux | `view_recipe` | Action lors d'un appui sur une recette ou un repas. `none` la désactive |
| `recipe_double_tap_action` | Les deux | `none` | Action lors d'un double appui sur une recette ou un repas |
| `recipe_hold_action` | Les deux | `add_to_mealplan` (recettes), `edit_mealplan` (planning) | Action lors d'un appui long sur une recette ou un repas (500 ms) |
| `show_recipe_menu` | Les deux | `true` | Affiche le bouton du menu ⋮ sur chaque recette |
| `show_view_recipe_button` | Recettes | `true` | Affiche *voir la recette* dans le menu ⋮ (déjà disponible sur la carte planning) |
| `show_add_to_mealplan_button` | Recettes | `true` | Affiche *ajouter au planning* dans le menu ⋮ |
| `show_shopping_list_button` | Recettes | `true` | Affiche *ajouter à la liste de courses* dans le menu ⋮ (déjà disponible sur la carte planning) |

### ☕ Soutien

Vous pouvez soutenir son développement par un don — cela aide à maintenir les cartes et à ajouter de nouvelles fonctionnalités. Merci ! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

## [4.1.1] - 2026-10-02

### ✨ New Features

- **`language` option** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — Each card can now use a language other than the Home Assistant one, selectable in the visual editor (*Language* panel). Home Assistant only offers one French, so Canadian or Belgian users could not get their meal names (*déjeuner / dîner / souper*). The option applies to labels, dates, times, the card's dialogs and the meal type chips of the editor. Tags are not case-sensitive (`fr-ca` is read as `fr-CA`), and an invalid value is ignored. Thanks to @alray31.
- **Canadian and Belgian French** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — New `fr-CA` and `fr-BE` translations.
- **Regional fallback** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — Translations now fall back from a regional tag to its base language before English (`fr-CA` → `fr` → `en`, `de-AT` → `de`).

### 🏗️ Architecture

- Recipes and favorites are loaded in parallel on the recipe card when `show_favorite` is enabled, saving one round trip on each load.
- Time formatting patterns are cached per language, so cards set to different languages no longer rebuild them on every render.
- Duplicated helpers merged: image URL checks, meal type order (now derived from the list of meal types), service calls, the loading indicator of the dialogs and the editors' configuration updates.
- Dead code removed: unused translation keys, CSS rules and type declarations.

### 📚 Documentation

- **Language** — The README documents the `language` option, the meal names of `fr`, `fr-CA` and `fr-BE`, and the translation fallback.

### ⚙️ New Config Options

| Option | Card | Default | Description |
|--------|------|---------|-------------|
| `language` | Both | HA language | Language of the card, e.g. `fr-CA`. An invalid value is ignored and the card keeps the Home Assistant language |

### ☕ Support

You can support its development with a donation — it helps keep the cards maintained and add new features. Thank you! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Option `language`** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — Chaque carte peut désormais utiliser une autre langue que celle de Home Assistant, sélectionnable dans l'éditeur visuel (panneau *Langue*). Home Assistant ne propose qu'un seul français : les utilisateurs canadiens ou belges ne pouvaient donc pas obtenir leurs noms de repas (*déjeuner / dîner / souper*). L'option s'applique aux libellés, aux dates, aux durées, aux dialogues de la carte et aux types de repas de l'éditeur. La casse n'a pas d'importance (`fr-ca` est lu comme `fr-CA`), et une valeur invalide est ignorée. Merci à @alray31.
- **Français canadien et belge** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — Nouvelles traductions `fr-CA` et `fr-BE`.
- **Repli régional** ([#83](https://github.com/domodom30/mealie-card/pull/83)) — Les traductions se rabattent désormais sur la langue de base d'une variante régionale avant l'anglais (`fr-CA` → `fr` → `en`, `de-AT` → `de`).

### 🏗️ Architecture

- Les recettes et les favoris sont chargés en parallèle dans la carte recettes quand `show_favorite` est activé, ce qui économise un aller-retour à chaque chargement.
- Les motifs de formatage des durées sont mis en cache par langue : des cartes réglées dans des langues différentes ne les reconstruisent plus à chaque rendu.
- Fonctions dupliquées fusionnées : vérification des URL d'image, ordre des types de repas (désormais tiré de la liste des types de repas), appels de service, indicateur de chargement des dialogues et mises à jour de configuration des éditeurs.
- Code mort supprimé : clés de traduction, règles CSS et déclarations de types inutilisées.

### 📚 Documentation

- **Langue** — Le README documente l'option `language`, les noms de repas de `fr`, `fr-CA` et `fr-BE`, et le repli des traductions.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
|--------|-------|--------|-------------|
| `language` | Les deux | Langue de HA | Langue de la carte, par ex. `fr-CA`. Une valeur invalide est ignorée et la carte garde la langue de Home Assistant |

### ☕ Soutien

Vous pouvez soutenir son développement par un don — cela aide à maintenir les cartes et à ajouter de nouvelles fonctionnalités. Merci ! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

## [4.1.0] - 2026-10-01

### ✨ New Features

- **Recipe images served by Home Assistant** ([#81](https://github.com/domodom30/mealie-card/pull/81)) — New `image_url` option to load recipe images from somewhere other than `url`. It accepts another Mealie URL, or a local path such as `/local/mealie` pointing to Mealie's `data/recipes` folder made available in Home Assistant's `/config/www`. Mealie can then stay on your home network while images still show remotely, and `url` keeps opening recipes in Mealie. When an image is missing from `image_url`, the card falls back to `url`.
- **Swedish translation** ([#81](https://github.com/domodom30/mealie-card/pull/81)) — Thanks to @skorpi0n.
- **Recipe actions menu** — The buttons laid over each recipe (*view recipe*, *add to meal plan*, *add to shopping list*, *edit*, *delete*) are now grouped in a ⋮ menu in the top-right corner of the recipe, like the day actions. They no longer hide the image.

### 🐛 Bug Fixes

- **`show_image` switched off while typing the URL** — In the visual editor, typing the Mealie URL went through incomplete addresses and turned *Show image* off, so it had to be turned back on by hand. It now turns on by itself as soon as a valid `url` or `image_url` is entered, and keeps your choice when you edit an address that was already valid.
- **`show_image` turned off when editing the URL** — For integrations that return full image addresses, editing `url` no longer turns *Show image* off, since those images do not depend on it.
- **Day actions ⋮ hard to see** — The day header ⋮ button inherited the white icon color meant for buttons laid over images, which made it nearly invisible on light themes. It now uses the theme's text color.

### 🎨 Theme Support

- **Cards follow the active theme** — The cards, the editor and the dialogs now take their colors, spacing, corner radius, shadows and typography from Home Assistant's theme variables instead of fixed values:
  - card background follows `ha-card-background` / `card-background-color` (it was previously forced to inherit its container);
  - recipe tiles follow `ha-card-border-radius` and `ha-card-box-shadow`;
  - secondary texts, recipe names, favorites and the *no image* placeholder follow `secondary-text-color`, `primary-color` and `error-color`, so custom themes are applied to them too;
  - spacing, radius and font weights use Home Assistant's design tokens, aligned on its 4px grid.
- **Reduced motion** — Transitions use Home Assistant's animation durations.

### 📚 Documentation

- **Recipe images** — The README documents `image_url`, the folder layout and file names Mealie uses (`original.webp`, `min-original.webp`, `tiny-original.webp`), and the fallback to `url`.

### ⚙️ New Config Options

| Option | Card | Default | Description |
|--------|------|---------|-------------|
| `image_url` | Both | - | Mealie URL or local path (`/local/…`) to load recipe images from, tried before `url` |

### ☕ Support

You can support its development with a donation — it helps keep the cards maintained and add new features. Thank you! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Images des recettes servies par Home Assistant** ([#81](https://github.com/domodom30/mealie-card/pull/81)) — Nouvelle option `image_url` pour charger les images des recettes depuis une autre source que `url`. Elle accepte une autre URL Mealie, ou un chemin local comme `/local/mealie` pointant vers le dossier `data/recipes` de Mealie rendu disponible dans le dossier `/config/www` de Home Assistant. Mealie peut ainsi rester sur le réseau local tout en affichant les images à distance, et `url` continue d'ouvrir les recettes dans Mealie. Quand une image est absente de `image_url`, la carte se rabat sur `url`.
- **Traduction suédoise** ([#81](https://github.com/domodom30/mealie-card/pull/81)) — Merci à @skorpi0n.
- **Menu des actions de recette** — Les boutons posés sur chaque recette (*voir la recette*, *ajouter au planning*, *ajouter à la liste de courses*, *modifier*, *supprimer*) sont désormais regroupés dans un menu ⋮ en haut à droite de la recette, comme les actions du jour. Ils ne masquent plus l'image.

### 🐛 Corrections

- **`show_image` désactivé pendant la saisie de l'URL** — Dans l'éditeur visuel, la saisie de l'URL Mealie passait par des adresses incomplètes et désactivait *Afficher l'image*, qu'il fallait réactiver à la main. L'option s'active désormais d'elle-même dès qu'une `url` ou une `image_url` valide est saisie, et conserve votre choix quand vous modifiez une adresse déjà valide.
- **`show_image` désactivé en modifiant l'URL** — Pour les intégrations qui renvoient des adresses d'image complètes, modifier `url` ne désactive plus *Afficher l'image*, puisque ces images n'en dépendent pas.
- **⋮ des actions du jour peu visible** — Le bouton ⋮ de l'en-tête de jour héritait de l'icône blanche prévue pour les boutons posés sur les images, ce qui le rendait presque invisible avec un thème clair. Il utilise désormais la couleur de texte du thème.

### 🎨 Prise en charge des thèmes

- **Les cartes suivent le thème actif** — Les cartes, l'éditeur et les dialogues prennent désormais leurs couleurs, espacements, arrondis, ombres et typographie dans les variables du thème Home Assistant plutôt que dans des valeurs fixes :
  - le fond des cartes suit `ha-card-background` / `card-background-color` (il était auparavant forcé à hériter de son conteneur) ;
  - les tuiles de recette suivent `ha-card-border-radius` et `ha-card-box-shadow` ;
  - les textes secondaires, noms de recette, favoris et l'icône *image absente* suivent `secondary-text-color`, `primary-color` et `error-color`, et donc aussi les thèmes personnalisés ;
  - espacements, arrondis et taille des fonts utilisent le design de Home Assistant, alignés sur sa grille de 4px.
- **Animations réduites** — Les transitions utilisent les durées d'animation de Home Assistant,.

### 📚 Documentation

- **Images des recettes** — Le README documente `image_url`, l'arborescence et les noms de fichiers utilisés par Mealie (`original.webp`, `min-original.webp`, `tiny-original.webp`), et le repli sur `url`.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
|--------|-------|--------|-------------|
| `image_url` | Les deux | - | URL Mealie ou chemin local (`/local/…`) d'où charger les images des recettes, essayé avant `url` |

### ☕ Soutien

Vous pouvez soutenir son développement par un don — cela aide à maintenir les cartes et à ajouter de nouvelles fonctionnalités. Merci ! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

## [4.0.0]

### ✨ New Features

- **Add a recipe from the mealplan card** ([#75](https://github.com/domodom30/mealie-card/issues/75)) — Each day header gains an *add recipe* action. It opens a dialog to search your Mealie recipes, pick one and add it to that day with the meal type of your choice. When `show_image` is enabled, results show thumbnails and a button switches between list and grid views.
- **Day actions menu** — The day header actions (*add recipe*, *random meal*, *add note*) are now grouped in a ⋮ menu, so the header no longer overflows narrow columns.

### 🐛 Bug Fixes

- **Mealplan dialogs closed by a background refresh** — A refresh of the mealplan card (tab back in focus after 30 seconds, calendar update, midnight) replaced the whole card with a loading spinner, which closed any open dialog and lost what was typed. The card now keeps its dialogs mounted, and the current plan stays visible, dimmed, until the new one arrives.

### 📚 Documentation

- **Recipe images away from home** ([#80](https://github.com/domodom30/mealie-card/issues/80)) — The README now explains that images are loaded by the browser directly from the `url` option, not through Home Assistant. The URL must therefore be reachable from every device showing the dashboard, and use `https` when Home Assistant does.
- **README refresh** — New screenshots, complete configuration examples listing every option of both cards, the `result_limit` default aligned with the code (`9999`, i.e. all recipes), and a new *Support* section with the Ko-fi link.

### ⚙️ New Config Options

| Option | Card | Default | Description |
|--------|------|---------|-------------|
| `show_add_recipe_button` | Mealplan | `true` | Show *add recipe* in each day's ⋮ menu |

### ☕ Support

You can support its development with a donation — it helps keep the cards maintained and add new features. Thank you! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Ajouter une recette depuis la carte planning** ([#75](https://github.com/domodom30/mealie-card/issues/75)) — L'en-tête de chaque jour gagne une action *ajouter une recette*. Elle ouvre un dialogue pour chercher parmi vos recettes Mealie, en choisir une et l'ajouter à ce jour avec le type de repas voulu. Quand `show_image` est activé, les résultats affichent des vignettes et un bouton bascule entre vue liste et vue grille.
- **Menu des actions du jour** — Les actions de l'en-tête de jour (*ajouter une recette*, *repas aléatoire*, *ajouter une note*) sont désormais regroupées dans un menu ⋮, pour que l'en-tête ne déborde plus des colonnes étroites.

### 🐛 Corrections

- **Dialogues du planning fermés par un rafraîchissement en arrière-plan** — Un rafraîchissement de la carte planning (retour sur l'onglet après 30 secondes, mise à jour du calendrier, minuit) remplaçait toute la carte par un indicateur de chargement, ce qui fermait le dialogue ouvert et perdait la saisie. La carte conserve désormais ses dialogues, et le planning actuel reste visible, estompé, jusqu'à l'arrivée du nouveau.

### 📚 Documentation

- **Images des recettes hors du domicile** ([#80](https://github.com/domodom30/mealie-card/issues/80)) — Le README explique désormais que les images sont chargées par le navigateur directement depuis l'option `url`, et non via Home Assistant. Cette URL doit donc être joignable depuis chaque appareil affichant le tableau de bord, et utiliser `https` si Home Assistant le fait.
- **README actualisé** — Nouvelles captures d'écran, exemples de configuration complets listant toutes les options des deux cartes, valeur par défaut de `result_limit` alignée sur le code (`9999`, soit toutes les recettes), et nouvelle section *Support* avec le lien Ko-fi.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
|--------|-------|--------|-------------|
| `show_add_recipe_button` | Planning | `true` | Afficher *Ajouter une recette* dans le menu ⋮ de chaque jour |

### ☕ Soutien

Vous pouvez soutenir son développement par un don — cela aide à maintenir les cartes et à ajouter de nouvelles fonctionnalités. Merci ! 🙏

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

---

## [3.0.8] - 2026-09-14

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

### 🐛 Bug Fixes

- **Search bar losing focus while typing** ([#74](https://github.com/domodom30/mealie-card/issues/74)).

---

🇫🇷 *Français*

### 🐛 Corrections

- **Perte du focus de la barre de recherche pendant la saisie** ([#74](https://github.com/domodom30/mealie-card/issues/74)).

---

## [3.0.7] - 2026-09-14

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

### 🐛 Bug Fixes

- **Deleting or editing a mealplan entry failed with `expected str at 'mealplan_id'`** ([#73](https://github.com/domodom30/mealie-card/pull/73)) — `update_mealplan` and `delete_mealplan` require `mealplan_id` as a string; the cards now send it as such, and the API layer's types reflect this contract directly.

---

🇫🇷 *Français*

### 🐛 Corrections

- **La suppression ou la modification d'une entrée du planning échouait avec `expected str at 'mealplan_id'`** ([#73](https://github.com/domodom30/mealie-card/pull/73)) — `update_mealplan` et `delete_mealplan` exigent `mealplan_id` sous forme de chaîne ; les cartes l'envoient désormais ainsi, et les types de la couche API reflètent directement ce contrat.

---

## [3.0.6] - 2026-08-22

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

### ✨ New Features

- **Open recipes in Mealie** ([#61](https://github.com/domodom30/mealie-card/issues/61)) — New `recipe_view` option on both cards: the built-in dialog (default, unchanged), an embedded Mealie page, or a new browser tab. Needs `url`; falls back to the dialog without it.
- **Delete a mealplan entry** — The mealplan card gains a delete dialog for an existing entry.
- **Day ranges** — `day_offset` now accepts an inclusive range such as `0-6` or `1-7`, setting both the first day and how many days are shown; a single number still means one day. This replaces `days_to_show`, which is still read and rewritten to the equivalent range when the editor opens. Capped at 31 days.
- **Fourth day/meal layout** — *Days and meals side by side* is selectable in the editor, with `days_columns` and `recipes_columns` setting how many columns each side-by-side layout uses instead of letting the available width decide.
- **Per-button control of the recipe actions** — The four tile buttons of the mealplan card (view recipe, shopping list, edit, delete) toggle individually, and `show_note_button` covers the add-note button. All stay on by default, so existing cards are untouched.
- **Editor footer** — Both editors end with the card name, the version read from `package.json` at build time, and a Ko-fi link drawn as an icon and a translated label, so opening the editor makes no external request.

### 🐛 Bug Fixes

- **`Action mealie.add_recipe_to_shopping_list not found`** ([#62](https://github.com/domodom30/mealie-card/issues/62)) — The Mealie integration bundled with Home Assistant only exposes a subset of the actions the cards use. Favourites, rating, shopping list and mealplan edit are now gated on `hass.services` and only appear when the action exists, instead of failing at click time. Errors are reported with a localized message rather than the raw backend error.
- **Search bar invisible on the recipe card** ([#49](https://github.com/domodom30/mealie-card/issues/49)) — The card uses the frontend's `ha-input-search` when available, and the field is drawn as an outline over a transparent background instead of a filled block that took on the card's own colour.
- **Mealplan freshness** — No more forced reload on every DOM reattach; instead, update signals carry a revision counter and are replayed when a card reattaches to the DOM or a tab regains focus. A plan changed from another dashboard view — or straight from Mealie — no longer stays stale until a browser reload, and a reload requested while one is running is queued rather than dropped.
- **Side-by-side layouts had no visible effect** — The grids asked for 280px-wide columns, which a card of usual width can never fit twice, so they always collapsed back to a single column. Columns now come from `recipes_columns` and `days_columns`, and the layout mode is no longer silently rewritten in the editor.
- **Density on tablets** — The recipe card now follows the card width through container queries: 2 columns from 420px, 5 from 570px, 6 from 1100px, and a 160px auto-fill below that for phones. On the mealplan card, *meals side by side* caps at 2 recipes per row when a day column is narrower than 570px.
- **Duplicate card registration** — When a HACS upgrade leaves two bundle versions loaded, the second registration threw `NotSupportedError` and took down every card on the dashboard. Registration is now guarded.
- **Smaller fixes** — `result_limit` is no longer capped at 10, which silently truncated the recipe list; the shopping list dialog skips the ingredient selection step when the chosen list has no todo entity to diff against; unfavouriting from the dialog removes the recipe from the list immediately while keeping the optimistic rollback.

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `recipe_view` | Both | `dialog` | `dialog`, `webview` or `browser` |
| `mealie_group_slug` | Both | `home` | Group segment of the Mealie recipe URL |
| `show_note_button` | Mealplan | `true` | Show the *add note* button |
| `days_columns` | Mealplan | `2` | Day columns when *days side by side* is active |
| `days_to_show` | Mealplan | - | **Deprecated** — superseded by ranges in `day_offset`, still read |
| `recipes_columns` | Mealplan | `2` | Meal columns when *meals side by side* is active |
| `show_view_recipe_button` | Mealplan | `true` | Show the *view recipe* button |
| `show_shopping_list_button` | Mealplan | `true` | Show the *add to shopping list* button |
| `show_edit_mealplan_button` | Mealplan | `true` | Show the *edit mealplan entry* button |
| `show_delete_mealplan_button` | Mealplan | `true` | Show the *delete from mealplan* button |

> The embedded view uses your browser's Mealie session — the integration's API token is server-side and cannot be reused. Both Mealie and Home Assistant must be served over HTTPS for the session cookie to reach the frame. The dialog header keeps an *Open in Mealie* button as a fallback.

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Ouvrir les recettes dans Mealie** ([#61](https://github.com/domodom30/mealie-card/issues/61)) — Nouvelle option `recipe_view` sur les deux cartes : dialogue interne (défaut, inchangé), page Mealie intégrée, ou nouvel onglet du navigateur. Nécessite `url` ; retombe sur le dialogue sans elle.
- **Supprimer une entrée du planning** — La carte planning dispose d'un dialogue de suppression pour une entrée existante.
- **Plages de jours** — `day_offset` accepte désormais une plage bornes incluses comme `0-6` ou `1-7`, qui fixe à la fois le premier jour et le nombre de jours affichés ; un nombre simple vaut toujours un seul jour. Cela remplace `days_to_show`, qui reste lu et converti en plage équivalente à l'ouverture de l'éditeur. Plafonné à 31 jours.
- **Quatrième disposition jour/repas** — *Jours et repas côte à côte* est sélectionnable dans l'éditeur, avec `days_columns` et `recipes_columns` qui fixent le nombre de colonnes de chaque disposition côte à côte au lieu de laisser la largeur disponible décider.
- **Contrôle bouton par bouton des actions sur les recettes** — Les quatre boutons de la vignette du planning (voir la recette, liste de courses, modifier, supprimer) s'activent individuellement, et `show_note_button` couvre le bouton d'ajout de note. Tous restent actifs par défaut, les cartes existantes sont donc inchangées.
- **Pied de page des éditeurs** — Les deux éditeurs se terminent par le nom de la carte, la version lue dans `package.json` à la compilation, et un lien Ko-fi rendu sous forme d'icône et de libellé traduit : ouvrir l'éditeur ne déclenche aucune requête externe.

### 🐛 Corrections

- **`Action mealie.add_recipe_to_shopping_list introuvable`** ([#62](https://github.com/domodom30/mealie-card/issues/62)) — L'intégration Mealie livrée avec Home Assistant n'expose qu'une partie des actions utilisées par les cartes. Favoris, note, liste de courses et édition du planning sont maintenant conditionnés à `hass.services` et n'apparaissent que si l'action existe, au lieu d'échouer au clic. Les erreurs sont signalées par un message traduit plutôt que par l'erreur brute du backend.
- **Barre de recherche invisible sur la carte recettes** ([#49](https://github.com/domodom30/mealie-card/issues/49)) — La carte utilise le `ha-input-search` du frontend quand il est disponible, et le champ se dessine par son contour sur fond transparent au lieu d'un bloc plein qui prenait la couleur de la carte.
- **Fraîcheur du planning** — Plus de rechargement forcé à chaque réinsertion dans le DOM ; à la place, les signaux de mise à jour portent un compteur de révision et sont rejoués quand une carte réintègre le DOM ou quand un onglet redevient visible. Un planning modifié depuis une autre vue du tableau de bord — ou directement dans Mealie — ne reste plus obsolète jusqu'au rechargement du navigateur, et un rechargement demandé pendant qu'un autre tourne est mis en file plutôt qu'abandonné.
- **Dispositions côte à côte sans effet visible** — Les grilles réclamaient des colonnes de 280px, qu'une carte de largeur courante ne peut jamais loger deux fois : elles retombaient toujours sur une seule colonne. Le nombre de colonnes vient maintenant de `recipes_columns` et `days_columns`, et le mode de disposition n'est plus silencieusement réécrit dans l'éditeur.
- **Densité sur tablette** — La carte recettes suit désormais la largeur disponible via des container queries : 2 colonnes à partir de 420px, 5 à partir de 570px, 6 à partir de 1100px, et un remplissage automatique à 160px en dessous pour les téléphones. Sur la carte planning, *repas côte à côte* plafonne à 2 recettes par ligne quand une colonne jour fait moins de 570px de large.
- **Double enregistrement des cartes** — Quand une mise à jour HACS laisse deux versions du bundle chargées, le second enregistrement levait `NotSupportedError` et cassait toutes les cartes du tableau de bord. L'enregistrement est désormais protégé.
- **Corrections mineures** — Le `result_limit` n'est plus plafonné à 10, ce qui tronquait silencieusement la liste des recettes ; le dialogue liste de courses ignore l'étape de sélection des ingrédients quand la liste choisie n'a pas d'entité todo permettant de comparer les éléments ; le retrait d'un favori depuis le dialogue enlève immédiatement la recette de la liste, tout en conservant le rollback optimiste.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
| -------- | ------- | -------- | ------------- |
| `recipe_view` | Les deux | `dialog` | `dialog`, `webview` ou `browser` |
| `mealie_group_slug` | Les deux | `home` | Segment de groupe de l'URL de recette Mealie |
| `show_note_button` | Planning | `true` | Afficher le bouton *Ajouter une note* |
| `days_columns` | Planning | `2` | Colonnes de jours quand *Jours côte à côte* est actif |
| `days_to_show` | Planning | - | **Déprécié** — remplacé par les plages de `day_offset`, toujours lu |
| `recipes_columns` | Planning | `2` | Colonnes de repas quand *Repas côte à côte* est actif |
| `show_view_recipe_button` | Planning | `true` | Afficher le bouton *Voir la recette* |
| `show_shopping_list_button` | Planning | `true` | Afficher le bouton *Ajouter à la liste de courses* |
| `show_edit_mealplan_button` | Planning | `true` | Afficher le bouton *Modifier l'entrée du planning* |
| `show_delete_mealplan_button` | Planning | `true` | Afficher le bouton *Supprimer du planning* |

> La vue intégrée s'appuie sur la session Mealie du navigateur — le token de l'intégration reste côté serveur et n'est pas réutilisable. Mealie et Home Assistant doivent être servis en HTTPS pour que le cookie de session atteigne la frame. L'en-tête du dialogue conserve un bouton *Ouvrir dans Mealie* comme recours.

---

## [3.0.5] - 2026-07-18

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

### ✨ New Features

- **Multi-day mealplan in a single card** — The mealplan card can now show several days at once. New `days_to_show` option (Today up to 7 days); each day is its own section with a date header and its own random / add-note buttons. Works together with `day_offset`, which sets the first day to display.
- **Day layout** — New `days_layout` option to arrange days **stacked** (vertical) or **side by side** (horizontal, responsive columns that wrap on narrow screens), independent from the meal layout inside a day.

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `days_to_show` | Mealplan | `1` | Number of days to display starting from the offset day (1–7) |
| `day_offset` | Mealplan | `0` | Offset of the first day to display (0 = today, 1 = tomorrow…, up to 30) |
| `days_layout` | Mealplan | `vertical` | Arrange days stacked (`vertical`) or side by side (`horizontal`) |

### 🔄 Changed

- **`day_offset` retained alongside `days_to_show`** ([#48](https://github.com/domodom30/mealie-card/issues/48)) — `day_offset` sets the first day shown (0 = today, 1 = tomorrow…) while `days_to_show` sets how many consecutive days follow. Set `days_to_show: 1` with a `day_offset` to show a single offset day (e.g. only tomorrow).
- Recipe detail dialog: section titles (Times / Ingredients / Instructions) now use the Home Assistant secondary text color.

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Planning multi-jours dans une seule carte** — La carte planning peut afficher plusieurs jours à la fois. Nouvelle option `days_to_show` (Aujourd'hui jusqu'à 7 jours) ; chaque jour est une section avec son en-tête de date et ses propres boutons repas aléatoire / note. Fonctionne conjointement avec `day_offset`, qui définit le premier jour affiché.
- **Disposition des jours** — Nouvelle option `days_layout` pour disposer les jours **empilés** (vertical) ou **côte à côte** (horizontal, colonnes responsives qui reviennent à la ligne sur petit écran), indépendamment de la disposition des repas d'un jour.

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
| -------- | ------- | -------- | ------------- |
| `days_to_show` | Planning | `1` | Nombre de jours à afficher à partir du jour de départ (1–7) |
| `day_offset` | Planning | `0` | Décalage du premier jour affiché (0 = aujourd'hui, 1 = demain…, jusqu'à 30) |
| `days_layout` | Planning | `vertical` | Jours empilés (`vertical`) ou côte à côte (`horizontal`) |

### 🔄 Modifications

- **`day_offset` conservé aux côtés de `days_to_show`** ([#48](https://github.com/domodom30/mealie-card/issues/48)) — `day_offset` définit le premier jour affiché (0 = aujourd'hui, 1 = demain…) tandis que `days_to_show` définit le nombre de jours consécutifs affichés ensuite. Associez `days_to_show: 1` à un `day_offset` pour n'afficher qu'un seul jour décalé (par ex. uniquement demain).
- Dialog de détail recette : les titres des sections (Temps / Ingrédients / Instructions) utilisent désormais la couleur de texte secondaire de Home Assistant.

---

## [3.0.4] - 2026-05-30

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

### ✨ New Features

- **Edit mealplan entries** — New pencil button on each mealplan entry; opens a pre-filled edit dialog to change the date, meal type, recipe or note content (`update_mealplan` service)
- **Recipe favorites** — Heart toggle button in the recipe detail dialog to add/remove recipes from Mealie favorites; new `show_favorites_only` mode in the recipe card to display only favorited recipes (`get_recipe_favorites`, `add_recipe_favorite`, `remove_recipe_favorite` services)
- **Interactive star ratings** — Star rating is now clickable directly on recipe cards (mealplan & recipe card) and in the recipe dialog; hover preview before confirming; optimistic UI with rollback on error (`rate_recipe` service)
- **Add recipe to shopping list** — New cart button on recipe cards and in the recipe detail dialog; opens a dialog to select the shopping list and adjust quantity; shopping lists are discovered automatically from Home Assistant entity registry (`add_recipe_to_shopping_list` service)
- **Random mealplan** — New dice button on note-type mealplan entries to randomly fill a meal slot (`set_random_mealplan` service); can be hidden via `show_random_button: false`
- **Import recipe from URL** — New import button in the recipe card toolbar; opens a dialog to paste a URL and optionally include tags; refreshes the recipe list on success (`import_recipe` service)

### ⚙️ New Config Options

| Option | Card | Default | Description |
| -------- | ------ | --------- | ------------- |
| `show_random_button` | Mealplan | `true` | Show the random meal button on note entries |
| `show_favorites_only` | Recipe | `false` | Show only favorited recipes |
| `show_import_button` | Recipe | `false` | Show the import recipe button |
| `default_shopping_list_id` | Both | `""` | Pre-select a shopping list in the shopping dialog |

### 🏗️ Architecture

- `_renderInteractiveRating()` and `_setRating()` moved to `MealieBaseCard` — all cards share the same interactive rating logic with per-recipe state (Map-based)
- Three new dialog components: `mealplan-edit-dialog.ts`, `shopping-list-dialog.ts`, `recipe-import-dialog.ts`
- Shopping list IDs resolved via HA entity registry WebSocket (`todo.*` Mealie entities)

### 🐛 Bug Fixes

- **Images missing when the integration returns an empty `image` field** ([#37](https://github.com/domodom30/mealie-card/issues/37)) — The image URL is rebuilt from the recipe identifier, which never depended on `image`; the empty field no longer prevents it. Requires the `url` option. Recipes that genuinely have no image now display nothing instead of a broken-image icon. Same symptom as [#9](https://github.com/domodom30/mealie-card/issues/9) and [#32](https://github.com/domodom30/mealie-card/issues/32).

---

🇫🇷 *Français*

### ✨ Nouvelles fonctionnalités

- **Modification des entrées du planning** — Nouveau bouton crayon sur chaque entrée du planning ; ouvre un dialog pré-rempli pour modifier la date, le type de repas, la recette ou le texte d'une note (service `update_mealplan`)
- **Favoris de recettes** — Bouton cœur dans le dialog de détail pour ajouter/retirer une recette des favoris Mealie ; nouveau mode `show_favorites_only` sur la carte recettes pour n'afficher que les favoris (services `get_recipe_favorites`, `add_recipe_favorite`, `remove_recipe_favorite`)
- **Notation interactive** — Les étoiles sont désormais cliquables directement sur les vignettes (carte planning & carte recettes) et dans le dialog de détail ; aperçu au survol ; mise à jour optimiste avec retour arrière en cas d'erreur (service `rate_recipe`)
- **Ajout au panier** — Nouveau bouton panier sur les vignettes de recettes et dans le dialog de détail ; ouvre un dialog pour choisir la liste de courses et ajuster la quantité ; les listes sont découvertes automatiquement depuis le registre d'entités Home Assistant (service `add_recipe_to_shopping_list`)
- **Repas aléatoire** — Nouveau bouton dé sur les entrées de type note dans le planning pour remplir aléatoirement un créneau (service `set_random_mealplan`) ; masquable via `show_random_button: false`
- **Import de recette par URL** — Nouveau bouton d'import dans la barre d'outils de la carte recettes ; dialog avec champ URL et option d'inclusion des tags ; rafraîchit la liste après succès (service `import_recipe`)

### ⚙️ Nouvelles options de configuration

| Option | Carte | Défaut | Description |
| -------- | ------- | -------- | ------------- |
| `show_random_button` | Planning | `true` | Afficher le bouton repas aléatoire sur les notes |
| `show_favorites_only` | Recettes | `false` | N'afficher que les recettes favorites |
| `show_import_button` | Recettes | `false` | Afficher le bouton d'import de recette |
| `default_shopping_list_id` | Les deux | `""` | Pré-sélectionner une liste de courses dans le dialog |

### 🏗️ Architecture

- `_renderInteractiveRating()` et `_setRating()` déplacés dans `MealieBaseCard` — toutes les cartes partagent la même logique de notation interactive avec un état par recette (basé sur Map)
- Trois nouveaux composants dialog : `mealplan-edit-dialog.ts`, `shopping-list-dialog.ts`, `recipe-import-dialog.ts`
- UUID des listes de courses résolu via le WebSocket du registre d'entités HA (entités `todo.*` Mealie)

### 🐛 Corrections

- **Images absentes quand l'intégration renvoie un champ `image` vide** ([#37](https://github.com/domodom30/mealie-card/issues/37)) — L'URL de l'image est reconstruite à partir de l'identifiant de la recette, ce qui n'a jamais dépendu du champ `image` ; celui-ci, vide, ne bloque plus la reconstruction. Nécessite l'option `url`. Les recettes réellement sans image n'affichent plus une icône d'image cassée mais rien du tout. Même symptôme que [#9](https://github.com/domodom30/mealie-card/issues/9) et [#32](https://github.com/domodom30/mealie-card/issues/32).

---

## [3.0.3] - 2026-04-05

### ✨ New Features

- **Automatic card refresh** — Cards now stay up to date on always-on dashboards instead of freezing after the first load. They react to the Mealie integration's entities (`calendar.mealie_*` for the mealplan card, `sensor.mealie_*` for the recipe card), so changes made in Mealie appear on the integration's next coordinator update — no browser reload and no polling interval to configure (#34)
- **Midnight rollover** — The mealplan card automatically switches to the next day's meals at midnight (#34)

---

### 🐛 Bug Fixes

- **Mealplan auto-refresh** — The mealplan card now refreshes automatically after a recipe is added, without requiring a browser reload
- **Servings in recipe dialog** — `show_servings` now correctly displays in the recipe detail dialog

---

## [3.0.2] - 2026-03-31

### ✨ New Features

- **Servings display** — New `show_servings` option to display recipe servings and yield quantity alongside the star rating

### 🐛 Bug Fixes

- Fixed `RecipeIngredient.food` type: was incorrectly typed as `string`, now correctly mapped to a `RecipeFood` object matching the `aiomealie` Python model
- Fixed `RecipeIngredient.unit` and `RecipeFood` field names to match actual API response (`recipe_servings`, `recipe_yield_quantity`)
- Removed non-existent `RecipeInstruction.instruction` field — ingredient fallback now uses `ing.food?.name`
- Fixed `MealieRecipe.tags` type: was `string[]`, now `RecipeTag[]` with `tag_id`, `name`, `slug`

### 🌐 Languages

- Added `show_rating` and `show_servings` keys to all 11 translation files (DA, DE, ES, IT, NL, PL, PT, PT-BR, RO were missing them)

---

## [3.0.1] - 2026-03-28

### ✨ New Features

- **Visual Editor** — Both cards now have a full graphical editor in the Home Assistant Lovelace interface (no YAML required for most options)
- **Recipe Dialog** — Clicking a recipe opens a detailed dialog with ingredients, instructions, and timings
- **Star Ratings** — New `show_rating` option to display recipe star ratings
- **Recipes Layout** — New `recipes_layout` option for the meal plan card (`vertical` / `horizontal`)
- **Image Proxy** — Automatic proxy for legacy Mealie installations where images are stored as hash codes; configure `url` to enable

### ⚠️ Breaking Changes

- `config_entry_id` is now the primary configuration parameter — select your Mealie integration directly in the editor
- `days_to_show` renamed to `day_offset` — behavior unchanged (0 = today, 1 = tomorrow, etc.)
- `clickable` option removed — recipes are always clickable when `config_entry_id` is configured
- `mealie_url` / `group` are deprecated; use `config_entry_id` for API connection and `url` only for image proxy fallback

### 🌐 Languages

- Added Dutch (NL), Portuguese (PT), Brazilian Portuguese (PT-BR) — now 11 languages total

### 🏗️ Architecture

- Migrated CSS stylesheets to TypeScript-native LitElement styles
- Dedicated dialog components (`MealieRecipeDialog`, `MealieMealplanDialog`)
- New `BaseMealieCardEditor` base class with shared editor logic
- Image proxy utility (`image-proxy.ts`) with automatic URL vs hash detection

---

## [2.2.1] - 2025-01-11

### 🐛 Bug Fixes

- Fixed display of the "Add to mealplan" button (Safari)
- Fixed the problem with image URLs

---

## [2.2.0] - 2025-12-15

### ✨ New Features

- **Dialog Integration** — Recipe links now open in a sleek dialog window instead of external tabs
- **Quick Meal Planning** — Added button to instantly add recipes to your meal plan
- **Horizontal Layout** — New layout option for meal card display

### 🐛 Bug Fixes

- Fixed theme compatibility with Frosted Glass Theme
- Corrected recipe count display in grid view
- Fixed meal display indexing (0: today / 1: tomorrow / etc...)
- Improved horizontal meal display layout

### ⚠️ Breaking Changes

- Recipe links now open in dialogs by default — update `clickable` configuration if needed
- `day_to_show` parameter behavior changed:

```yaml
  day_to_show: 0  # Shows today only (1 = tomorrow, 2 = day after tomorrow, etc.)
```

---

## [2.1.8] - 2025-11-11

### ✨ New Features

- Added Danish language support (DA)
- Added option to show/hide recipe descriptions

---

## [2.1.7] - 2025-11-09

### ✨ New Features

- Added `layout` configuration option for meal card
  - Choose between `vertical` or `horizontal` display modes
