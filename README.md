# my-cli-tool

A simple command-line tool built with Node.js, using only built-in modules (zero runtime dependencies).

## Requirements

- Node.js >= 18

## Install

Clone the repository and install globally:

```bash
git clone https://github.com/chf1688/my-cli-tool.git
cd my-cli-tool
npm install -g .
```

Or run it directly without installing:

```bash
node bin/index.js greet
```

## Usage

```bash
# Greet (defaults to "World")
my-cli greet

# Greet a specific name
my-cli greet Doubao

# Show help
my-cli --help

# Show version
my-cli --version
```

## Project structure

```
my-cli-tool/
├── bin/
│   └── index.js      # CLI entry point
├── lib/
│   └── greet.js      # Core logic
├── package.json
├── LICENSE
└── .gitignore
```

## License

[MIT](./LICENSE)
