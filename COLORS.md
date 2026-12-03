# Color Palette Reference

| Color Name | Hex Code | Description |
| :--- | :--- | :--- |
| **Red JP** | `#BC002D` | Japanese flag crimson red |
| **Red ID** | `#FF0000` | Indonesian flag red |
| **White** | `#FFFFFF` | Pure white |

---

## Usage Guide

### 1. TypeScript / JavaScript
```typescript
import { COLORS } from "@/constants/colors";

console.log(COLORS.redJP); // #BC002D
console.log(COLORS.redID); // #FF0000
console.log(COLORS.white); // #FFFFFF
```

### 2. Tailwind CSS
Available utility classes:
- Background: `bg-red-jp`, `bg-red-id`
- Text: `text-red-jp`, `text-red-id`
- Border: `border-red-jp`, `border-red-id`

### 3. CSS Variables
```css
var(--color-red-jp) /* #BC002D */
var(--color-red-id) /* #FF0000 */
```
