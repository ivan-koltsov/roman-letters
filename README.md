# Roman Letters Calculator

Strict Roman numeral parser/validator.

## Usage

```bash
npm test
```

Convert a Roman numeral to an integer:

```bash
npm run roman -- MCMXCIX
```

## API

- `romanToInt(input: string): number`  
  Returns the integer value if `input` is a valid Roman numeral; otherwise throws.

- `isValidRoman(input: string): boolean`  
  Convenience boolean check.

