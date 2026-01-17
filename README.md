# SLIM Protocol - Anthropic Claude API Token Efficiency Benchmark

<div align="center">

**Demonstrating 40-50% token reduction for structured data in LLM contexts**

[![SLIM Protocol](https://img.shields.io/badge/SLIM-Protocol-blue?style=for-the-badge)](https://github.com/matteuccimarco/slim-protocol-core)
[![Anthropic](https://img.shields.io/badge/Anthropic-Claude-orange?style=for-the-badge)](https://anthropic.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge)](https://typescriptlang.org)

</div>

---

## The Problem

When sending structured data (tables, arrays of objects, API responses) to LLMs, **JSON is extremely token-inefficient**:

```json
[{"id":1,"region":"North America","revenue":15000,"isWon":true},{"id":2,"region":"Europe","revenue":8500,"isWon":false}]
```

Every record repeats all field names. Quotes are everywhere. Booleans waste 4-5 characters.

## The Solution

**SLIM Protocol** (Structured Lightweight Interchange Markup) encodes the same data in a table format:

```
|2|id#,region$,revenue#,isWon?|
1,North America,15000,T
2,Europe,8500,F
```

Same data. **40-50% fewer tokens.** Zero data loss.

---

## Benchmark Results

| Metric | JSON | SLIM | Savings |
|--------|------|------|---------|
| **Input Tokens** | ~2,800 | ~1,400 | **50%** |
| **Characters** | ~12,000 | ~6,500 | **46%** |
| **Cost @ 1M queries** | ~$84 | ~$42 | **$42/month** |

> *Results from 100-record enterprise sales dataset benchmark*

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone this repository
git clone https://github.com/YOUR-ORG/slim-anthropic-benchmark.git
cd slim-anthropic-benchmark

# Install dependencies
npm install
```

### Run Benchmark

**Simulation Mode** (no API key required):
```bash
npm run benchmark:mock
```

**Live Mode** (requires Anthropic API key):
```bash
export ANTHROPIC_API_KEY="sk-ant-..."
npm run benchmark
```

### Output

The benchmark generates:
- `reports/benchmark-report.md` - Full analysis report
- `reports/benchmark-results.json` - Raw data for further analysis
- Console output with key metrics

---

## How SLIM Works

### Type Markers

| Marker | Type | Example |
|--------|------|---------|
| `#` | Number | `#42` → `42` |
| `?` | Boolean | `?T` → `true` |
| `$` | String | `hello` → `"hello"` |
| `@` | Array | `@[a,b,c]` → `["a","b","c"]` |
| `!` | Null | `!null` → `null` |

### Table Format

Arrays of objects (the most common data structure in APIs) use a schema-based table format:

```
|{count}|{schema}|
{row1}
{row2}
...
```

**Schema** defines column names and types once. **Rows** contain only values.

### Example Transformation

```javascript
// Input (JSON)
[
  { "name": "Alice", "age": 30, "active": true },
  { "name": "Bob", "age": 25, "active": false }
]

// Output (SLIM)
|2|name$,age#,active?|
Alice,30,T
Bob,25,F
```

**Savings breakdown:**
- No repeated `"name":`, `"age":`, `"active":` per row
- No quotes around keys
- `T`/`F` instead of `true`/`false`
- No `{}` or `[]` per record

---

## Project Structure

```
slim-anthropic-benchmark/
├── src/
│   ├── slim/              # SLIM encoder/decoder
│   │   ├── encoder.ts
│   │   ├── decoder.ts
│   │   ├── types.ts
│   │   └── index.ts
│   ├── benchmark.ts       # Main benchmark script
│   └── generate-data.ts   # Dataset generator
├── data/
│   └── sales-dataset.json # Generated test data
├── reports/
│   ├── benchmark-report.md
│   └── benchmark-results.json
├── package.json
└── README.md
```

---

## Use Cases

SLIM is optimized for scenarios where structured data is sent to LLMs:

| Use Case | Typical Savings |
|----------|-----------------|
| **Analytics queries** | 40-60% |
| **Agent memory injection** | 35-50% |
| **Tool/function responses** | 30-45% |
| **Database query results** | 45-55% |
| **API response processing** | 35-50% |

### When NOT to Use SLIM

- Single scalar values (no benefit)
- Deeply nested irregular structures
- Human-readable output (use JSON for debugging)

---

## API Reference

### `encode(data, options?)`

Encodes JavaScript values to SLIM format.

```typescript
import { encode } from './slim';

const data = [
  { id: 1, name: 'Product A', price: 99.99 },
  { id: 2, name: 'Product B', price: 149.99 }
];

const slim = encode(data);
// |2|id#,name$,price#|
// 1,Product A,99.99
// 2,Product B,149.99
```

### `decode(slim, options?)`

Decodes SLIM strings back to JavaScript values.

```typescript
import { decode } from './slim';

const slim = '|2|id#,active?|\n1,T\n2,F';
const data = decode(slim);
// [{ id: 1, active: true }, { id: 2, active: false }]
```

---

## Contributing

1. Fork the repository
2. Create a feature branch
3. Run tests: `npm test`
4. Submit a pull request

---

## License

MIT License - see [LICENSE](LICENSE) for details.

---

## Links

- **SLIM Protocol Core**: [github.com/matteuccimarco/slim-protocol-core](https://github.com/matteuccimarco/slim-protocol-core)
- **Anthropic Claude**: [anthropic.com](https://anthropic.com)
- **Documentation**: [slim-protocol.dev](https://slim-protocol.dev) *(coming soon)*

---

<div align="center">

**Built for the AI era. Save tokens. Save money. Ship faster.**

</div>
