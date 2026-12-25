# Emoji Shortcodes for Hermes Desktop

Type `:skull:` and get 💀, the way chat apps do it.

![Suggestions](docs/suggestions.png)

- Close the second colon and the shortcode turns into the emoji.
- Or type two letters, like `:sk`, and pick from the list: arrow keys to move, Enter or Tab to pick, Esc to close.
- Picking with Enter never sends your message. Ctrl+Z undoes a swap.
- Emoji you use often move to the top.
- Clock times, links, words with a colon in them and anything in backticks are left alone.

## Install

```bash
hermes plugins install nevermore131315/emoji-shortcodes --enable
```

Then switch it on in Hermes Desktop under **Capabilities > Plugins**. Needs Hermes 1.0.3 or newer. Built and tested on Linux with Hermes 1.1.0; macOS and Windows are untested.

## Hermes has a built-in version

Hermes can suggest emoji itself when **Message Reactions** is on in Settings > Appearance. That switch also lets your agent react to your messages. Use this plugin if you want only the emoji. With both on you will see two lists.

## What it touches

- It listens for typing in the message box, and takes the arrow keys, Enter, Tab and Esc only while its list is open.
- It reads the emoji list that ships with Hermes. It makes no network requests and changes no settings.
- It counts which emoji you pick, in the plugin's own storage, to sort the list.

Plugin authors: add a `data-emoji-shortcodes` attribute to a `<textarea>` and shortcodes work there too.

## Licence

MIT
