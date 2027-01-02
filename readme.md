# Mealie Cards

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://hacs.xyz)
[![GitHub Release](https://img.shields.io/github/release/domodom30/mealie-card.svg)](https://github.com/domodom30/mealie-card/releases)

Collection of 3 custom Lovelace cards to display your Mealie recipes, meal plans and shopping lists in Home Assistant.

<p align="center">
  <img src="./images/mealie-demo.gif" width="800" alt="Mealie Recipe Card: filtering recipes by tag, opening a recipe, adjusting servings, checking ingredients to add to a shopping list, then cooking mode">
</p>

⭐ **Using the cards? A star on the repository helps other users find them.**

## Available Cards

This package includes **three distinct cards**:

### 🍽️ Mealie Meal Card
Displays your meal plan organized by date and meal type.

<img src="./images/mealie_mealplan.png" width="480" alt="Mealie Meal Card: period navigation and three days of meal plan with images, meal types, ratings and times">

### 📚 Mealie Recipe Card
Displays a searchable list of your Mealie recipes.

<img src="./images/mealie_recipes.png" alt="Mealie Recipe Card: search, category and tag filters, recipe grid with images, ratings and times, and pagination">

### 🛒 Mealie Shopping List Card
Displays a Mealie shopping list to check off, add to and clean up.

<img src="./images/mealie_shopping_list.png" alt="Mealie Shopping List Card: items to check off, add field and completed section">

## Features

- 📅 **Meal Plan** - View your planned meals
- 🗓️ **Multi-day View** - Display up to 31 consecutive days in a single card, stacked or side by side
- ⏪ **Period Navigation** - Browse previous and next periods of the meal plan, and jump back to today
- 🕒 **Meal Types** - Organization by breakfast, lunch, dinner, etc.
- 📖 **Recipe List** - Browse your Mealie recipes
- 🔍 **Search** - Optional search bar to filter the recipe list
- 🏷️ **Tags & Filters** - Show the categories and tags of each recipe, and filter the recipe list by tapping them; the filter chips fold behind a toolbar button so they never push the recipes down
- 🔃 **Sorting** - Sort recipes by name, rating or randomly
- 🎲 **Surprise Me** - Open a random recipe among the ones currently displayed
- ➕ **Add to Meal** - Quickly plan a recipe from its ⋮ menu
- 🍴 **Add Recipe to a Day** - Search your recipes from the meal plan and add one to a given day, as a list or a grid with thumbnails
- ⋮ **Actions Menus** - Each day header (add recipe, random meal, add note) and each recipe (view, add to meal plan, shopping list, edit, delete) groups its actions in a compact ⋮ menu
- 👆 **Tap, Long Press & Double Tap** - Tap a recipe to open it, long-press it to add it to the meal plan (recipe card) or edit the meal plan entry (meal card). Each gesture, including an optional double tap, is configurable in the visual editor, handy on tablets
- ✏️ **Edit Meal Plan** - Change the date, meal type, recipe or note of an existing entry
- 🎲 **Random Meal** - Fill a meal slot with a randomly picked recipe
- 📥 **Recipe Import** - Import a recipe into Mealie from a URL
- 🛒 **Shopping List** - Add a recipe's ingredients to a Mealie shopping list, or every recipe of the displayed meal plan at once
- ❤️ **Favorites** - Toggle recipes as favorites and optionally show only favorited recipes (see [optional actions](#optional-actions))
- 🖼️ **Images** - Optional recipe image display, loaded from Mealie or served by Home Assistant from a local folder
- ⭐ **Ratings** - Star ratings, editable directly from the cards and the recipe dialog when the integration allows it (see [optional actions](#optional-actions)). With a keyboard, move between the stars with the arrow keys and press Enter to rate
- 🍽️ **Servings** - Display recipe servings and yield quantity
- ⏱️ **Preparation Time** - Display prep, cooking, and total time
- 🖱️ **Recipe Dialog** - Click a recipe to open a detailed dialog (ingredients to check and add to a shopping list, instructions, notes, nutrition facts, link to the original source), with its own choice of [displayed details](#recipe-dialog-content)
- ✅ **Shopping List Card** - Check off, add and remove the items of a Mealie shopping list, and clear the completed ones in one tap
- 👩‍🍳 **Cooking Mode** - Follow a recipe one step at a time from the recipe dialog (chef hat button), with the ingredients used by each step scaled to the chosen servings, ingredients to check off, swipe navigation, timers detected in the step text or set by hand that keep running after the dialog is closed and ring when done, and a screen that stays awake
- 🔗 **Open in Mealie** - Optionally open recipes in the Mealie web interface, either embedded in the card or in a new browser tab
- 🎨 **Visual Editor** - Full configuration via Home Assistant's graphical interface
- 🌐 **Multilingual** - Support for EN/FR/FR-CA/FR-BE/DE/ES/IT/NL/PL/PT/PT-BR/DA/RO/SV (14 languages), with a per-card `language` option for regional variants Home Assistant doesn't offer


## Installation

### HACS (Recommended)

Mealie Card is available in the default HACS store.

[![Open your Home Assistant instance and open this repository inside HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=domodom30&repository=mealie-card&category=plugin)

1. Open HACS in Home Assistant
2. Search for **Mealie Card**
3. Click **Download**
4. Reload your browser (HACS registers the dashboard resource for you)

### Manual Installation

1. Download the `mealie-card.js` file from the [latest release](https://github.com/domodom30/mealie-card/releases)
2. Copy this file to your `config/www/` folder
3. Add the resource in Home Assistant:
   - Go to **Settings** → **Dashboards** → **Resources**
   - Click **Add Resource**
   - URL: `/local/mealie-card.js?v=1` (bump the `v` value after each update so browsers fetch the new file)
   - Type: **JavaScript Module**
4. Reload your browser

## Prerequisites

- **Home Assistant 2026.3.0** or higher, 2026.9.0 or higher recommended
- **Mealie Integration** configured in Home Assistant
- A working **Mealie** instance

> **Important**: These cards require the Mealie integration to be installed and configured in Home Assistant. Use `config_entry_id` to link the card to your integration — the visual editor lets you pick it from a list.

### Optional actions

The cards only show a feature when your Mealie integration provides the action it needs. The integration bundled with Home Assistant does not provide all of them: the features marked *No* below stay hidden unless you use a Mealie integration that adds the action.

| Feature | Required action | Bundled with Home Assistant |
|---------|-----------------|-----------------------------|
| Edit a meal plan entry | `mealie.update_mealplan` | Yes, in 2026.9.0 and higher |
| Delete a meal plan entry | `mealie.delete_mealplan` | Yes, in 2026.9.0 and higher |
| Rate a recipe | `mealie.rate_recipe` | No, ratings are read-only |
| Favorites | `mealie.get_recipe_favorites`, `mealie.add_recipe_favorite`, `mealie.remove_recipe_favorite` | No |

Shopping lists work with the bundled integration. The cards use the most precise action available:

1. `mealie.add_recipe_to_shopping_list` adds a whole recipe at once. It is not bundled with Home Assistant.
2. `mealie.add_ingredient`, bundled with Home Assistant 2026.11.0 and higher, adds the ingredients one by one with their food, unit and quantity.
3. Otherwise, the ingredients are added as text, which Mealie tries to recognize.

You can see the actions available on your system in **Developer tools** → **Actions**.

## Configuration

### Visual Editor

All three cards include a **full visual editor**. Click ✏️ (edit) in the Lovelace interface to access graphical configuration without writing YAML.

---

### 🍽️ Meal Card

Displays your meal plan for today and/or upcoming days.

#### Complete Configuration
```yaml
type: custom:mealie-mealplan-card
config_entry_id: <your_entry_id>
url: https://mealie.yourdomain.com
image_url: /local/mealie
recipe_view: dialog
mealie_group_slug: home
language: fr-CA
day_offset: 0-6
days_layout: horizontal
days_columns: 2
entry_types:
  - breakfast
  - lunch
  - dinner
show_image: true
show_rating: true
show_servings: true
show_description: true
show_prep_time: true
show_perform_time: true
show_total_time: true
show_add_recipe_button: true
show_random_button: true
show_note_button: true
show_recipe_menu: true
show_view_recipe_button: true
show_shopping_list_button: true
show_edit_mealplan_button: true
show_delete_mealplan_button: true
default_shopping_list_id: <your_shopping_list_id>
recipe_tap_action: view_recipe
recipe_hold_action: edit_mealplan
recipe_double_tap_action: none
recipes_layout: horizontal
recipes_columns: 2
```

#### Configuration Options

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `type` | string | Yes | - | `custom:mealie-mealplan-card` |
| `config_entry_id` | string | Yes | - | ID of the Mealie integration config entry |
| `url` | string | No | - | URL of your Mealie instance, used to load recipe images and to open recipes in Mealie. Must be reachable from the device displaying the dashboard — see [Recipe images](#recipe-images) |
| `image_url` | string | No | - | Where to load recipe images from, tried before `url`: another Mealie URL, or a local path served by Home Assistant such as `/local/mealie`. Images missing there fall back to `url` — see [Serving images through Home Assistant](#serving-images-through-home-assistant) |
| `recipe_view` | string | No | `dialog` | Where the *view recipe* button opens the recipe: `dialog` (inside the card), `webview` (embedded Mealie page), `browser` (new tab). Falls back to `dialog` when `url` is not set |
| `recipe_details` | map | No | - | Details shown in the recipe dialog, independently of the card — see [Recipe dialog content](#recipe-dialog-content) |
| `recipe_layout` | map | No | - | Where each detail is placed in the recipe dialog, and its appearance — see [Recipe dialog layout](#recipe-dialog-layout) |
| `mealie_group_slug` | string | No | `home` | Group segment of the Mealie recipe URL (`/g/{group}/r/{slug}`). Only matters for unauthenticated access |
| `language` | string | No | HA language | Language of the card (e.g. `fr-CA`, `fr-BE`). Overrides the Home Assistant language, useful for regional variants HA doesn't offer |
| `day_offset` | number \| string | No | `0` | Which days to display: a single offset (`0` = today, `1` = tomorrow, …) for one day, or an inclusive range such as `0-6` (today and the next 6 days) or `1-7` (tomorrow through 7 days ahead). Capped at 31 days |
| `days_to_show` | number | No | - | **Deprecated**, kept for backward compatibility. Number of days starting from `day_offset`; use a range in `day_offset` instead. Existing configs keep working, and opening the editor rewrites them to the equivalent range |
| `days_layout` | string | No | `vertical` | Layout of the day sections (`vertical` = stacked, `horizontal` = side by side) |
| `days_columns` | number | No | `2` | Number of day columns when `days_layout: horizontal`. Falls back to a single column when the card is narrower than 420px |
| `day_header_format` | string | No | `long` | Format of the day headers: `long` (`Sunday, December 13`), `short` (`Sunday, Dec 13`) or `weekday` (`Today`, `Tomorrow`, `Monday`). Today's header always reads `Today`. Useful for narrow side-by-side layouts |
| `entry_types` | list | No | `[]` | Meal types to display (`breakfast`, `lunch`, `dinner`, `side`, `dessert`, `drink`, `snack`). Empty = all types |
| `show_image` | boolean | No | `false` | Display recipe images. Needs `url` or `image_url` — see [Recipe images](#recipe-images) |
| `show_rating` | boolean | No | `false` | Display recipe star ratings. They are read-only without the `rate_recipe` action — see [optional actions](#optional-actions) |
| `show_servings` | boolean | No | `false` | Display recipe servings and yield quantity; the servings badge is hidden when the yield already states the same number (*8 mini-baguettes*) |
| `show_description` | boolean | No | `false` | Display recipe descriptions |
| `show_categories` | boolean | No | `false` | Display recipe categories |
| `show_tags` | boolean | No | `false` | Display recipe tags |
| `show_prep_time` | boolean | No | `true` | Display preparation time |
| `show_perform_time` | boolean | No | `true` | Display cooking time |
| `show_total_time` | boolean | No | `true` | Display total time |
| `timer_done_action` | action | No | - | Home Assistant action run when a cooking timer ends, for example a TTS message on a speaker. `{timer}`, `{label}`, `{step}` and `{recipe}` in its `data` are replaced by the duration in words, the timer name, the step number and the recipe name — see [Timer alarm on a speaker](#timer-alarm-on-a-speaker) |
| `show_add_recipe_button` | boolean | No | `true` | Show *add recipe* in each day's ⋮ menu. It opens a recipe search to add a recipe to that day |
| `show_random_button` | boolean | No | `true` | Show *random meal* in each day's ⋮ menu. Only shown if the Mealie integration exposes the `set_random_mealplan` service |
| `show_note_button` | boolean | No | `true` | Show *add note* in each day's ⋮ menu |
| `show_navigation` | boolean | No | `false` | Show a bar with previous / next buttons to browse the meal plan by periods of the size set in `day_offset`, and a button to come back to today |
| `show_plan_shopping_button` | boolean | No | `false` | Show a button that adds every recipe of the displayed days to a shopping list (a recipe planned twice is added twice) |
| `show_recipe_menu` | boolean | No | `true` | Show the ⋮ menu button on each meal. Hide it to rely on gestures only. The keyboard only triggers `recipe_tap_action`, so keep the menu if other actions must stay reachable without a pointer |
| `show_view_recipe_button` | boolean | No | `true` | Show *view recipe* in each recipe's ⋮ menu |
| `show_shopping_list_button` | boolean | No | `true` | Show *add to shopping list* in each recipe's ⋮ menu |
| `show_edit_mealplan_button` | boolean | No | `true` | Show *edit mealplan entry* in each recipe's ⋮ menu. Also requires the `update_mealplan` service |
| `show_delete_mealplan_button` | boolean | No | `true` | Show *delete from mealplan* in each recipe's ⋮ menu. Also requires the `delete_mealplan` service |
| `default_shopping_list_id` | string | No | `""` | Shopping list pre-selected when adding a recipe to a shopping list |
| `recipe_tap_action` | string | No | `view_recipe` | Action when tapping a meal: `view_recipe` (follows `recipe_view`), `add_to_shopping_list`, `edit_mealplan`, `delete_mealplan` (asks for confirmation) or `none`. Independent of the `show_recipe_menu` and `show_*_button` options, which only control the ⋮ menu. Also triggered with Enter or Space on a focused meal |
| `recipe_hold_action` | string | No | `edit_mealplan` | Action when long-pressing a meal (500 ms): same values as `recipe_tap_action`. Notes without a recipe only support `edit_mealplan` and `delete_mealplan` |
| `recipe_double_tap_action` | string | No | `none` | Action when double-tapping a meal: same values as `recipe_tap_action`. When set, a single tap waits 250 ms to tell it apart from a double tap |
| `recipes_layout` | string | No | `vertical` | Recipe layout within each day (`vertical` or `horizontal`) |
| `recipes_columns` | number | No | `2` | Number of recipe columns when `recipes_layout: horizontal`. Falls back to a single column when the day section is narrower than 380px |

---

### 📚 Recipe Card

Displays a searchable list of your Mealie recipes.

#### Complete Configuration
```yaml
type: custom:mealie-recipe-card
config_entry_id: <your_entry_id>
url: https://mealie.yourdomain.com
image_url: /local/mealie
recipe_view: dialog
mealie_group_slug: home
language: fr-CA
result_limit: 10
page_size: 0
show_search: true
show_favorites_only: false
show_favorite: true
show_import_button: true
show_recipe_menu: true
show_view_recipe_button: true
show_add_to_mealplan_button: true
show_shopping_list_button: true
default_shopping_list_id: <your_shopping_list_id>
recipe_tap_action: view_recipe
recipe_hold_action: add_to_mealplan
recipe_double_tap_action: none
show_image: true
show_rating: true
show_servings: true
show_description: true
show_prep_time: true
show_perform_time: true
show_total_time: true
```

#### Configuration Options

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `type` | string | Yes | - | `custom:mealie-recipe-card` |
| `config_entry_id` | string | Yes | - | ID of the Mealie integration config entry |
| `url` | string | No | - | URL of your Mealie instance, used to load recipe images and to open recipes in Mealie. Must be reachable from the device displaying the dashboard — see [Recipe images](#recipe-images) |
| `image_url` | string | No | - | Where to load recipe images from, tried before `url`: another Mealie URL, or a local path served by Home Assistant such as `/local/mealie`. Images missing there fall back to `url` — see [Serving images through Home Assistant](#serving-images-through-home-assistant) |
| `recipe_view` | string | No | `dialog` | Where the *view recipe* button opens the recipe: `dialog` (inside the card), `webview` (embedded Mealie page), `browser` (new tab). Falls back to `dialog` when `url` is not set |
| `recipe_details` | map | No | - | Details shown in the recipe dialog, independently of the card — see [Recipe dialog content](#recipe-dialog-content) |
| `recipe_layout` | map | No | - | Where each detail is placed in the recipe dialog, and its appearance — see [Recipe dialog layout](#recipe-dialog-layout) |
| `mealie_group_slug` | string | No | `home` | Group segment of the Mealie recipe URL (`/g/{group}/r/{slug}`). Only matters for unauthenticated access |
| `language` | string | No | HA language | Language of the card (e.g. `fr-CA`, `fr-BE`). Overrides the Home Assistant language, useful for regional variants HA doesn't offer |
| `result_limit` | number | No | `9999` | Maximum number of recipes to display. The default shows all recipes; the visual editor accepts 1–100. Ignored when `page_size` is set |
| `page_size` | number | No | `0` | Recipes per page. When set, the card loads every recipe and shows them page by page with previous / next buttons; search, filters, sorting and *surprise me* then apply to all recipes. `0` disables pagination (the visual editor accepts 0–100). Cards added from the dashboard card picker start with `24`, which keeps the dashboard fast with many recipes |
| `show_search` | boolean | No | `false` | Display the search bar to filter recipes |
| `show_favorites_only` | boolean | No | `false` | Display only recipes marked as favorites in Mealie. Without the favorites actions, all recipes are displayed with a notice — see [optional actions](#optional-actions) |
| `show_favorite` | boolean | No | `false` | Display the favorite (heart) button on recipe cards. Requires the favorites actions — see [optional actions](#optional-actions) |
| `show_import_button` | boolean | No | `false` | Display the button to import a recipe from a URL |
| `show_category_filters` | boolean | No | `false` | Display the categories of the loaded recipes as chips; tapping chips keeps only the recipes that have all the selected ones. The chips are collapsed behind a filter button in the toolbar (a badge shows how many are active); when collapsed, only the selected chips stay visible with a *Clear filters* link |
| `show_tag_filters` | boolean | No | `false` | Display the tags of the loaded recipes as chips; can be combined with `show_category_filters` |
| `sort_by` | string | No | `none` | Order of the recipes: `none` (order returned by Mealie), `name`, `rating` (best first) or `random` (shuffled once per load) |
| `show_surprise_button` | boolean | No | `false` | Display a dice button that opens a random recipe among the ones currently displayed |
| `show_recipe_menu` | boolean | No | `true` | Show the ⋮ menu button on each recipe. Hide it to rely on gestures only. The keyboard only triggers `recipe_tap_action`, so keep the menu if other actions must stay reachable without a pointer |
| `show_view_recipe_button` | boolean | No | `true` | Show *view recipe* in each recipe's ⋮ menu |
| `show_add_to_mealplan_button` | boolean | No | `true` | Show *add to meal plan* in each recipe's ⋮ menu |
| `show_shopping_list_button` | boolean | No | `true` | Show *add to shopping list* in each recipe's ⋮ menu |
| `default_shopping_list_id` | string | No | `""` | Shopping list pre-selected when adding a recipe to a shopping list |
| `recipe_tap_action` | string | No | `view_recipe` | Action when tapping a recipe: `view_recipe` (follows `recipe_view`), `add_to_mealplan`, `add_to_shopping_list` or `none`. Independent of the `show_recipe_menu` and `show_*_button` options, which only control the ⋮ menu. Also triggered with Enter or Space on a focused recipe |
| `recipe_hold_action` | string | No | `add_to_mealplan` | Action when long-pressing a recipe (500 ms): same values as `recipe_tap_action` |
| `recipe_double_tap_action` | string | No | `none` | Action when double-tapping a recipe: same values as `recipe_tap_action`. When set, a single tap waits 250 ms to tell it apart from a double tap |
| `show_image` | boolean | No | `false` | Display recipe images. Needs `url` or `image_url` — see [Recipe images](#recipe-images) |
| `show_rating` | boolean | No | `false` | Display recipe star ratings. They are read-only without the `rate_recipe` action — see [optional actions](#optional-actions) |
| `show_servings` | boolean | No | `false` | Display recipe servings and yield quantity; the servings badge is hidden when the yield already states the same number (*8 mini-baguettes*) |
| `show_description` | boolean | No | `false` | Display recipe descriptions |
| `show_categories` | boolean | No | `false` | Display recipe categories |
| `show_tags` | boolean | No | `false` | Display recipe tags |
| `show_prep_time` | boolean | No | `true` | Display preparation time |
| `show_perform_time` | boolean | No | `true` | Display cooking time |
| `show_total_time` | boolean | No | `true` | Display total time |
| `timer_done_action` | action | No | - | Home Assistant action run when a cooking timer ends, for example a TTS message on a speaker. `{timer}`, `{label}`, `{step}` and `{recipe}` in its `data` are replaced by the duration in words, the timer name, the step number and the recipe name — see [Timer alarm on a speaker](#timer-alarm-on-a-speaker) |

---

### 🛒 Shopping List Card

Displays the items of a Mealie shopping list. It relies on the `todo` entities created by the Mealie integration, so it needs no extra component.

#### Complete Configuration
```yaml
type: custom:mealie-shopping-list-card
config_entry_id: <your_entry_id>
entity: todo.mealie_groceries
title: Groceries
language: fr-CA
show_add_item: true
show_completed: true
```

#### Configuration Options

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `type` | string | Yes | - | `custom:mealie-shopping-list-card` |
| `config_entry_id` | string | No | - | ID of the Mealie integration config entry. Narrows the default list to that instance when `entity` is not set |
| `entity` | string | No | First Mealie `todo` entity | Mealie shopping list (`todo.*` entity) to display |
| `title` | string | No | List name | Title shown at the top of the card |
| `language` | string | No | HA language | Language of the card (e.g. `fr-CA`, `fr-BE`) |
| `show_add_item` | boolean | No | `true` | Display the field to add an item |
| `show_completed` | boolean | No | `true` | Display the completed items in a collapsible section, with a button to clear them |

Changes made from the card are sent right away and the list refreshes when a recipe is added to it from the other cards. Changes made directly in Mealie, including renamed items, show up at the integration's polling interval (about 5 minutes).

Since Home Assistant 2026.6, this card is also suggested when you pick a Mealie list by entity in the card picker.

---

### Opening recipes in Mealie

Set `recipe_view` to `webview` to show the Mealie page inside the card dialog, or to `browser`
to open it in a new tab. Both need `url` to point at your Mealie instance; without it the button
keeps opening the built-in dialog.

The card cannot reuse the integration's API token — it lives server-side and is never exposed to
the frontend. The embedded view relies on your browser's own Mealie session instead: if you are
already signed in, the recipe shows up; otherwise Mealie's login page appears inside the frame
and you sign in once.

For that session cookie to reach an embedded frame, **both Mealie and Home Assistant must be
served over HTTPS** — Mealie sets `SameSite=None`, which browsers only honour on secure origins,
and Home Assistant refuses to embed an `http://` page in an `https://` dashboard. When the
embedded view stays blank, use the *Open in Mealie* button in the dialog header, or switch the
card to `browser`.

`mealie_group_slug` fills the `/g/{group}/r/{slug}` path. Mealie ignores it when you are signed
in and the recipe belongs to your own group, so the `home` default fits most installations.

---

### Recipe images

The Mealie integration returns only an image version hash (e.g. `image: euV9`), not the image itself. The card builds the image address from `image_url` and `url`, and **your browser or the Companion app loads it directly** from that address.

```yaml
url: https://mealie.yourdomain.com
```

This means:

- `url` or `image_url` is required to display images. The visual editor turns `show_image` on as soon as you enter a valid one.
- With `url` alone, images are loaded from Mealie, so Mealie must be reachable from every device that shows the dashboard. A local address such as `http://mynas.local:9925` only works on your home network: away from home, recipes load but images do not.
- If Home Assistant is served over `https`, use an `https` Mealie URL too — browsers block `http` images on `https` pages.

To see images remotely, you can expose Mealie through a reverse proxy with a public `https` address, reach your home network through a VPN (WireGuard, Tailscale…), or let Home Assistant serve the images as described below.

When the integration returns an empty `image` field for a recipe that does have an image in Mealie, the card rebuilds the image address from the recipe identifier. Recipes that genuinely have no image simply display no image.

#### Image height in the recipe dialog

In the recipe and meal plan dialogs, the whole image is shown without cropping, centred and limited to a height that adapts to the screen (between 160 and 320 px). To set your own maximum height, define the `--mealie-dialog-image-height` variable in your theme:

```yaml
my-theme:
  mealie-dialog-image-height: 200px
```

#### Recipe dialog content

By default, the recipe dialog shows the image, rating, description, categories and tags when they are enabled on the card, and every other detail the recipe contains. `recipe_details` changes this for the dialog only, for example to keep compact cards and a complete recipe. It is also available in the visual editor, under *Opening recipes* → *Recipe content and layout*.

```yaml
type: custom:mealie-recipe-card
config_entry_id: <your_entry_id>
show_description: false
recipe_details:
  show_description: true
  show_tags: true
  show_nutrition: false
```

| Key | Default |
|-----|---------|
| `show_image`, `show_rating`, `show_description`, `show_categories`, `show_tags`, `show_favorite` | Same as the card |
| `show_times`, `show_source`, `show_servings`, `show_ingredients`, `show_instructions`, `show_notes`, `show_nutrition` | `true` |

`show_servings` covers the servings selector, and the yield of recipes without a number of servings. Both are part of the ingredients section. `show_favorite` only works from the recipe card, and requires the favorites actions — see [optional actions](#optional-actions).

Nutrition facts and notes need Home Assistant 2026.10 or later, and only appear when the recipe has some. Nutrition facts are shown as stored in Mealie, which does not say whether they apply to one serving or to the whole recipe, so they do not change with the chosen servings. A note linked to a step is displayed with this step, including in cooking mode.

#### Recipe dialog layout

The recipe dialog opens full screen. On wide screens the image, with the rating below it, sits next to the description, followed by the tags; the times are shown as chips, and the ingredients stay visible in a left column while you scroll through the numbered steps. On narrow screens everything stacks in a single column. The content width is capped at 1200 px.

`recipe_layout` changes this arrangement. In the visual editor, open *Opening recipes* → *Recipe content and layout*: the arrows move a detail up and down, from one zone to the next, and a button restores the default layout.

```yaml
recipe_layout:
  beside_image: [rating, description, times]
  left: [instructions]
  right: [ingredients, nutrition]
  image_position: right
  image_size: large
  collapsed: [notes]
  max_width: 1000
```

| Key | Default | Description |
|-----|---------|-------------|
| `below_image` | `rating`, `favorite` | Details below the image |
| `beside_image` | `description` | Details next to the image |
| `top` | `categories`, `tags`, `source`, `times` | Full width, above the columns |
| `left` | `ingredients` | Left column |
| `right` | `instructions` | Right column |
| `bottom` | `notes`, `nutrition` | Full width, below the columns |
| `image_size` | `medium` | `small`, `medium` or `large` |
| `image_position` | `left` | `left`, `right` or `top` (centred) |
| `collapsed` | - | Sections folded when the recipe opens: `ingredients`, `instructions`, `notes`, `nutrition` |
| `max_width` | `1200` | Maximum content width in pixels, from 400 to 3000 |

A detail you do not list keeps its default zone. On narrow screens, the zones are stacked in the order of this table. The ingredients stay visible while you scroll when they are alone in their column.

To change the content width of every card at once, define the `--mealie-dialog-content-max-width` variable in your theme:

```yaml
my-theme:
  mealie-dialog-content-max-width: 1000px
```

#### Serving images through Home Assistant

If Mealie must stay on your home network while Home Assistant is reachable remotely, let Home Assistant serve the images through its `/local/` path:

1. Make Mealie's `data/recipes` folder available read-only inside Home Assistant's `/config/www` folder, for example as `/config/www/mealie` (bind mount, network share or sync).
2. Set `image_url` to the matching `/local/` path. Keep `url` to open recipes in Mealie and as a fallback:

   ```yaml
   url: http://mynas.local:9925
   image_url: /local/mealie
   ```

3. If `/config/www` did not exist when Home Assistant started, restart Home Assistant so that `/local/` is served.

The card expects Mealie's own file layout, one folder per recipe identifier:

```text
/config/www/mealie/
└── 99d427a7-8388-43b5-a8a6-f740d0c09f02/
    └── images/
        ├── original.webp
        ├── min-original.webp
        └── tiny-original.webp
```

Mealie creates these three files for every recipe image; files with other names or formats (such as `original.png`) are ignored. When an image is missing from the local folder, the card falls back to `url`.

> **Note**: files under `/local/` are served by Home Assistant without authentication, like Mealie's own image endpoint.

### Language

The cards follow the Home Assistant language. Set `language` to use another one for a single card, for example a regional variant Home Assistant doesn't offer:

```yaml
language: fr-CA
```

| Language | Breakfast | Lunch | Dinner |
|----------|-----------|-------|--------|
| `fr` | Petit-déjeuner | Déjeuner | Dîner |
| `fr-CA` | Déjeuner | Dîner | Souper |
| `fr-BE` | Petit-déjeuner | Dîner | Souper |

Translations are looked up for the exact language, then its base language, then English (`fr-CA` → `fr` → `en`, `de-AT` → `de` → `en`).

### Cooking mode

Open a recipe in the dialog view and press the chef hat button to switch to cooking mode. It shows one step at a time; use the *Previous* / *Next* buttons or the left and right arrow keys to move through the steps.

On touch screens, swipe left or right to change step.

- **Servings** — The servings selector stays available above the steps, so quantities can be adjusted while cooking.
- **Step ingredients** — When the Mealie recipe links ingredients to a step, they are listed under the step and scaled to the servings selected in the dialog.
- **Ingredient checklist** — In cooking mode, ingredients can be checked off as they are used; *All ingredients* opens the full list. The checklist is kept while the dialog stays on the same recipe.
- **Ingredients to a shopping list** — In the recipe view, check the missing ingredients and press *Add N ingredients to the list*: they are added to the Mealie shopping list with quantities scaled to the selected servings. The list set in `default_shopping_list_id` is used when found; otherwise a list selector is shown when there are several lists.
- **Timers** — Durations found in the step text (for example *10-12 minutes* or *1 h 30 min*) appear as buttons that start a timer. Any other duration can be added with the *Timer* button. A short alarm, a notification and a vibration (on supported devices) signal the end of a timer. Timers run in the browser: they keep running when the dialog is closed and are then shown at the top of the card. They also ring while you browse other Home Assistant pages in the same tab, and are shown again when you come back to the card. Reloading the page removes them.
- **Timer alarm on a speaker** — With `timer_done_action`, the end of a timer can also be announced by Home Assistant, see below.
- **Screen kept awake** — The screen does not go to sleep while cooking mode is open. This relies on the browser Screen Wake Lock API, which is only available when Home Assistant is served over HTTPS.

#### Timer alarm on a speaker

The alarm of a timer plays on the device showing the card, which is often quiet on a wall tablet. `timer_done_action` runs a Home Assistant action when a timer ends, in addition to the local alarm. It is set in the *Timers* panel of the visual editor, or in YAML. In every text of `data`, `{timer}` is replaced by the duration in words, in the card language (*5 seconds*, *1 hour 30 minutes*), so a speaker reads it correctly, `{label}` by the name shown on the card (*0:05*, *10-12 minutes*), `{step}` by the number of the step the timer was started from, and `{recipe}` by the recipe name.

```yaml
timer_done_action:
  action: perform-action
  perform_action: tts.speak
  target:
    entity_id: tts.google_translate_fr_fr
  data:
    media_player_entity_id: media_player.kitchen
    message: "{recipe}, step {step}: timer {timer} is done"
```

Any action works, for example `media_player.play_media` with a sound file or `notify.mobile_app_<phone>`. The timer runs in the browser, so Home Assistant must stay open in the tab or app where the timer was started until it ends.

### Not available yet

Some features need data or actions that the Home Assistant Mealie integration does not expose yet, so the cards cannot offer them: cookbooks, marking a recipe as cooked, opening a recipe by voice and AI-assisted import.

### Get Help

If you encounter issues:

- 🐛 [Report a bug](https://github.com/domodom30/mealie-card/issues/new?labels=bug)
- 💡 [Request a feature](https://github.com/domodom30/mealie-card/issues/new?labels=enhancement)

## ☕ Support

Mealie Cards is free and developed in my spare time. If it makes your meal planning easier and you would like to support my work, a donation is always appreciated — it helps me keep the cards maintained and add new features.

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/A1V11ZZTPI)

Starring the repository or reporting bugs also helps a lot. Thank you! 🙏
