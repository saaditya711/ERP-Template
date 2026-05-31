# EduERP Pro — React Admin Template

A production-ready React admin template for **Education ERP / HRMS / CRM** systems.
Connects to any REST API (designed for .NET Core with JWT authentication).

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy env template and set your API URL
cp .env.example .env.local

# Start dev server (http://localhost:3000)
npm start

# Production build
npm run build
```

---

## Project Structure

```
src/
├── App.js                    # Root: routing + layout wiring
├── index.js                  # React entry point
│
├── components/
│   ├── FormControls.js       # All 9 reusable form components
│   ├── Charts.js             # BarChart, LineChart, DonutChart
│   ├── Sidebar.js            # Navigation sidebar
│   └── Header.js             # Top header bar
│
├── pages/
│   ├── Dashboard.js          # Stats + 3 chart types
│   ├── StudentManagement.js  # DataTable demo (52 rows)
│   ├── LeadManagement.js     # CRM leads table
│   ├── ChartsPage.js         # All chart variants
│   ├── FormControlsDemo.js   # Every control on one page
│   └── PlaceholderPage.js    # Stub for wiring other modules
│
├── lib/
│   ├── auth.js               # JWT AuthStore + API client
│   └── sampleData.js         # Demo data (replace with real API calls)
│
└── styles/
    └── global.css            # Design tokens + all component styles
```

---

## Form Controls Reference

All controls are in `src/components/FormControls.js` and accept a consistent prop API.

| Component | Key Props |
|---|---|
| `TextBox` | `name, value, onChange, type, required, error, hint, prefix, suffix` |
| `NumberField` | `name, value, onChange, min, max, step, format, prefix` |
| `AutoComplete` | `name, value, onChange, source (array OR async fn), minChars` |
| `SelectField` | `name, value, onChange, options, multi, searchable, clearable` |
| `CheckBox` | `name, checked, onChange, indeterminate` |
| `RadioButton` | `name, value, checked, onChange` |
| `CheckboxList` | `name, value[], onChange, options, layout` |
| `RadioList` | `name, value, onChange, options, layout` |
| `Toggle` | `name, checked, onChange` |
| `DataTable` | `columns, data, serverSide, onFetch, totalCount, selectable, actions` |
| `FileUpload` | `name, multiple, accept, maxSize, onChange` |

### Example usage

```jsx
import { TextBox, SelectField, DataTable } from './components/FormControls';

function MyForm() {
  const [form, setForm] = useState({ name: '', dept: null });
  const set = (value, name) => setForm(f => ({ ...f, [name]: value }));

  return (
    <>
      <TextBox label="Name" name="name" value={form.name} onChange={set} required />
      <SelectField label="Department" name="dept" value={form.dept} onChange={set}
        options={[{ value: 'eng', label: 'Engineering' }]} />
    </>
  );
}
```

---

## Authentication (.NET Core Integration)

### How it works

1. On login, `api.login(username, password)` POSTs to `/api/auth/login`.
2. Your .NET Core server returns `{ token: "eyJ..." }` **and** sets an `HttpOnly` cookie.
3. The token is stored in `sessionStorage` (cleared on tab close).
4. Every subsequent `api.get/post/put/delete` call adds `Authorization: Bearer <token>` **and** sends `credentials: include` so the HttpOnly cookie is forwarded automatically.
5. On a 401 response the token is wiped and the page reloads (triggers re-login).

### .NET Core CORS setup

```csharp
// Program.cs
builder.Services.AddCors(options => {
    options.AddPolicy("frontend", policy => policy
        .WithOrigins("http://localhost:3000", "https://your-erp.domain.com")
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials());   // required for cookie forwarding
});

app.UseCors("frontend");
```

### Mobile apps (React Native / Expo)

Replace the two `sessionStorage` lines in `src/lib/auth.js` with `expo-secure-store` or `react-native-keychain`. The rest of the API client is identical.

---

## Server-side DataTable paging

```jsx
const [data, setData]   = useState([]);
const [total, setTotal] = useState(0);
const [loading, setLoading] = useState(false);

const fetchData = async ({ page, pageSize, sort, filters }) => {
  setLoading(true);
  const res = await api.get('/api/students', {
    page, pageSize,
    sortBy:  sort.col,
    sortDir: sort.dir,
    ...filters,
  });
  setData(res.items);
  setTotal(res.total);
  setLoading(false);
};

<DataTable
  columns={COLUMNS}
  data={data}
  loading={loading}
  serverSide
  totalCount={total}
  onFetch={fetchData}
  pageSize={20}
/>
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `REACT_APP_API_BASE_URL` | `` (empty) | Base URL of your .NET Core API |

---

## Tech Stack

- **React 18** (Create React App)
- **Pure CSS** — no Tailwind, no CSS-in-JS, just `global.css` with CSS variables
- **Zero chart libraries** — BarChart / LineChart / DonutChart are custom SVG
- **Zero table libraries** — DataTable is a custom component with sort/filter/paginate/server-side
- **Zero UI kit dependency** — every component is hand-rolled and fully customisable
