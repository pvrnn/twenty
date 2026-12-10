# Feedback Insights

Bring customer feedback from every channel into Twenty, group it into themes
with AI, and see it next to the people and companies it came from.

## Features

- **Feedback** object with source, sentiment and date, linked to a Person and a
  Company
- **Feedback themes** that group related feedback

### Roadmap

- AI auto-tagging: a database-event logic function that assigns a theme and a
  sentiment to each new piece of feedback
- Ingestion: an HTTP route for webhooks (support tools, surveys), plus
  connectors for common sources
- Insights page: themes ranked by volume and trend, with negative-sentiment
  spikes highlighted
- Alerts when a theme grows fast, and an agent skill to ask questions about the
  feedback in natural language

## Getting started

Setup instructions live in [SETUP.md](SETUP.md).

## Changelog

Notable changes are documented in [CHANGELOG.md](CHANGELOG.md).

## Learn more

- [Twenty Apps documentation](https://docs.twenty.com/developers/extend/apps/getting-started/quick-start)
- [Twenty CLI reference](https://docs.twenty.com/developers/extend/apps/operations/cli)
