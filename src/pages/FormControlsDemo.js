import React, { useState } from 'react';
import {
  TextBox, NumberField, AutoComplete, SelectField,
  CheckBox, RadioList, CheckboxList, Toggle, FileUpload,
} from '../components/FormControls';
import { DEPARTMENTS, ROLES, SKILLS_LIST, CITIES } from '../lib/sampleData';

const BLANK = {
  name: '', email: '', phone: '', website: '',
  age: 25, salary: 50000,
  department: null, roles: [], skills: [],
  gender: 'male', employment: ['fulltime'],
  newsletter: true, remoteWork: false, sms: false,
  city: null, employee: null,
  notes: '', avatar: [], docs: [],
};

// Simulated async employee search
const searchEmployees = async (q) => {
  await new Promise(r => setTimeout(r, 400));
  return [
    { value: 'e1', label: 'Amit Sharma — HR Manager'  },
    { value: 'e2', label: 'Pooja Singh — Accountant'  },
    { value: 'e3', label: 'Rahul Dev — IT Admin'      },
    { value: 'e4', label: 'Meera Joshi — Principal'   },
    { value: 'e5', label: 'Deepak Nair — Coordinator' },
  ].filter(e => e.label.toLowerCase().includes(q.toLowerCase()));
};

export default function FormControlsDemo() {
  const [form, setForm]       = useState(BLANK);
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (v, k) => setForm(f => ({ ...f, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())        e.name       = 'Name is required';
    if (!form.email.includes('@')) e.email      = 'Enter a valid email address';
    if (!form.department)         e.department  = 'Please select a department';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => { if (validate()) setSubmitted(true); };
  const handleReset  = () => { setForm(BLANK); setErrors({}); setSubmitted(false); };

  if (submitted) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 48 }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontSize: 20, marginBottom: 8 }}>Form Submitted Successfully!</h2>
        <p style={{ color: 'var(--text-3)', marginBottom: 24 }}>
          All controls are working correctly and the data is ready to POST to your .NET Core API.
        </p>
        <pre style={{
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 16, fontSize: 11, textAlign: 'left',
          maxWidth: 500, margin: '0 auto 24px', overflow: 'auto',
        }}>
          {JSON.stringify({
            ...form,
            avatar: `[${form.avatar.length} file(s)]`,
            docs:   `[${form.docs.length} file(s)]`,
          }, null, 2)}
        </pre>
        <button className="btn btn-primary" onClick={handleReset}>← Back to Form</button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">🧩 All Form Controls — Live Demo</div>
            <div className="card-subtitle">Every component is individually importable from components/FormControls.js</div>
          </div>
        </div>

        {/* ── Basic text inputs ── */}
        <div className="section-title">1 · Text Fields</div>
        <div className="form-grid" style={{ marginBottom: 18 }}>
          <TextBox label="Full Name" name="name" value={form.name} onChange={set}
            placeholder="Enter full name" required error={errors.name} />
          <TextBox label="Email Address" name="email" value={form.email} onChange={set}
            placeholder="name@institution.com" type="email" required error={errors.email} />
          <TextBox label="Phone Number" name="phone" value={form.phone} onChange={set}
            placeholder="+91 98765 43210" prefix="📞" />
          <TextBox label="Website" name="website" value={form.website} onChange={set}
            placeholder="https://example.com" prefix="🌐" hint="Optional" />
        </div>

        {/* ── Number fields ── */}
        <div className="section-title">2 · Number Fields</div>
        <div className="form-grid" style={{ marginBottom: 18 }}>
          <NumberField label="Age" name="age" value={form.age} onChange={set}
            min={16} max={100} required hint="Between 16 and 100" />
          <NumberField label="Annual Salary" name="salary" value={form.salary} onChange={set}
            step={5000} min={0} prefix="₹"
            format={v => Number(v).toLocaleString('en-IN')} />
        </div>

        {/* ── AutoComplete ── */}
        <div className="section-title">3 · AutoComplete</div>
        <div className="form-grid" style={{ marginBottom: 18 }}>
          <AutoComplete label="City / Location" name="city" value={form.city} onChange={set}
            source={CITIES} placeholder="Type city name…" hint="Searches static list" />
          <AutoComplete label="Employee Lookup" name="employee" value={form.employee} onChange={set}
            source={searchEmployees} placeholder="Search employee…"
            hint="Async API call (400 ms simulated delay)" />
        </div>

        {/* ── Select ── */}
        <div className="section-title">4 · Select (Searchable, Multi-select)</div>
        <div className="form-grid-3" style={{ marginBottom: 18 }}>
          <SelectField label="Department" name="department" value={form.department} onChange={set}
            options={DEPARTMENTS} required error={errors.department} placeholder="Select department" />
          <SelectField label="Assigned Roles" name="roles" value={form.roles} onChange={set}
            options={ROLES} multi placeholder="Select roles…" hint="Multiple allowed" />
          <SelectField label="Skills / Expertise" name="skills" value={form.skills} onChange={set}
            options={SKILLS_LIST} multi placeholder="Add skills…" hint="Choose all that apply" />
        </div>

        {/* ── Checkbox & Radio ── */}
        <div className="section-title">5 · Checkboxes & Radio Buttons</div>
        <div className="form-grid" style={{ marginBottom: 18 }}>
          <RadioList label="Gender" name="gender" value={form.gender} onChange={set}
            options={[
              { value: 'male',   label: 'Male'   },
              { value: 'female', label: 'Female' },
              { value: 'other',  label: 'Other'  },
            ]}
            layout="horizontal" />
          <CheckboxList label="Employment Type" name="employment" value={form.employment} onChange={set}
            options={[
              { value: 'fulltime',  label: 'Full-time'  },
              { value: 'parttime',  label: 'Part-time'  },
              { value: 'contract',  label: 'Contract'   },
            ]}
            layout="horizontal" />
        </div>

        {/* ── Checkbox list vertical ── */}
        <div className="section-title">6 · Checkbox List (Vertical)</div>
        <div className="form-grid" style={{ marginBottom: 18 }}>
          <CheckboxList label="Preferred Communication" name="comm" value={form.comm || []} onChange={set}
            options={[
              { value: 'email',   label: 'Email'      },
              { value: 'sms',     label: 'SMS'        },
              { value: 'whatsapp',label: 'WhatsApp'   },
              { value: 'call',    label: 'Phone Call' },
            ]} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <CheckBox label="Subscribe to newsletter"   name="newsletter" checked={form.newsletter}  onChange={set} />
            <Toggle   label="Enable remote work"        name="remoteWork" checked={form.remoteWork}  onChange={set} />
            <CheckBox label="SMS notifications"         name="sms"        checked={form.sms}         onChange={set} />
            <CheckBox label="Indeterminate state demo"  name="indet"      checked={false}            onChange={set} indeterminate />
          </div>
        </div>

        {/* ── Textarea ── */}
        <div className="section-title">7 · Textarea</div>
        <div style={{ marginBottom: 18 }}>
          <div className="form-group">
            <label className="form-label">Additional Notes</label>
            <textarea
              className="textarea"
              value={form.notes}
              onChange={e => set(e.target.value, 'notes')}
              placeholder="Enter remarks, special instructions or any additional information…"
            />
          </div>
        </div>

        {/* ── File upload ── */}
        <div className="section-title">8 · File Upload (Single &amp; Multi)</div>
        <div className="form-grid" style={{ marginBottom: 24 }}>
          <FileUpload label="Profile Photo" name="avatar" accept="image/*"
            onChange={set} hint="Upload JPG or PNG, max 5 MB" maxSize={5} />
          <FileUpload label="Supporting Documents" name="docs" multiple
            accept=".pdf,.doc,.docx" onChange={set}
            hint="Certificates, marksheets etc. — max 10 MB each" maxSize={10} />
        </div>

        {/* ── Actions ── */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button className="btn btn-outline" onClick={handleReset}>Reset</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Submit Form →</button>
        </div>
      </div>
    </div>
  );
}
