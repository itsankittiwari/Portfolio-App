export const GROUPS = ['Back end', 'Front end', 'Data', 'Tools']

// `code` is a short example of the tool, not code from a job.
export const skills = [
  {
    name: 'Python',
    group: 'Back end',
    about: 'REST APIs, data cleaning, automation and third-party integrations.',
    used: ['Consent platform APIs', 'Cookie crawler', 'Vendor-risk integrations'],
    code: `def overdue(invoices, today):
    return [
        i for i in invoices
        if not i.paid and i.due < today
    ]`,
  },
  {
    name: 'Flask',
    group: 'Back end',
    about: 'Web APIs in Python, one route at a time.',
    used: ['ManoTrack'],
    code: `@app.get("/projects/<int:year>")
def by_year(year):
    rows = Project.query.filter_by(year=year)
    return jsonify([r.to_dict() for r in rows])`,
  },
  {
    name: 'Odoo ERP',
    group: 'Back end',
    about: 'Custom modules, approval workflows and JavaScript components for its web interface.',
    used: ['DPIA module', 'Approval workflows'],
    code: `class SaleOrder(models.Model):
    _inherit = "sale.order"

    needs_review = fields.Boolean(
        compute="_compute_needs_review")

    @api.depends("amount_total")
    def _compute_needs_review(self):
        for order in self:
            total = order.amount_total
            order.needs_review = total > 100000`,
  },
  {
    name: 'PostgreSQL',
    group: 'Back end',
    about: 'Schema design with constraints and indexes, and queries tuned to use them.',
    used: ['Consent audit trail', 'Vendor-risk data'],
    code: `SELECT customer_id, SUM(total) AS spent
FROM orders
WHERE created_at >= now() - interval '30 days'
GROUP BY customer_id
ORDER BY spent DESC;`,
  },
  {
    name: 'MySQL',
    group: 'Back end',
    about: 'Relational data, joins and reports in SQL.',
    code: `SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name;`,
  },
  {
    name: 'REST APIs',
    group: 'Back end',
    about: 'Building them, and calling other people’s with authentication, retries and logging.',
    used: ['Consent platform', 'Vendor-risk integrations'],
    code: `retry = Retry(total=3, backoff_factor=1,
    status_forcelist=[429, 502, 503])
session.mount("https://", HTTPAdapter(max_retries=retry))

res = session.get(url, headers=auth, timeout=10)
res.raise_for_status()`,
  },
  {
    name: 'Selenium',
    group: 'Back end',
    about: 'Driving a real browser to see what a website does.',
    used: ['Cookie crawler'],
    code: `driver.get("https://example.com")

for cookie in driver.get_cookies():
    print(cookie["name"], cookie["domain"])`,
  },
  {
    name: 'Supabase',
    group: 'Back end',
    about: 'A hosted Postgres database, called straight from React.',
    used: ['Business website'],
    code: `const { data, error } = await supabase
  .from('messages')
  .select('id, subject')
  .order('created_at', { ascending: false })`,
  },
  {
    name: 'React',
    group: 'Front end',
    about: 'Hooks, components and widgets that drop into any website.',
    used: ['Consent widget', 'Cookie banner', 'News app', 'This site'],
    code: `function Skill({ name }) {
  const [open, setOpen] = useState(false)
  return (
    <button onClick={() => setOpen(!open)}>
      {name} {open && <Details />}
    </button>
  )
}`,
  },
  {
    name: 'JavaScript',
    group: 'Front end',
    about: 'Modern ES6+, in the browser and inside Odoo.',
    used: ['Odoo web components', 'ManoTrack admin panel', 'my five early projects'],
    code: `const winner = LINES.find(([a, b, c]) =>
  board[a] &&
  board[a] === board[b] &&
  board[a] === board[c]
)`,
  },
  {
    name: 'HTML5',
    group: 'Front end',
    about: 'Page structure that browsers and screen readers understand.',
    code: `<label>
  City
  <input name="city" autocomplete="off">
</label>
<button type="submit">Get weather</button>`,
  },
  {
    name: 'CSS3',
    group: 'Front end',
    about: 'Layout, colour and movement.',
    code: `.strip {
  flex: 1;
  transition: flex-grow 0.5s;
}
.strip.open {
  flex-grow: 9;
}`,
  },
  {
    name: 'Tailwind',
    group: 'Front end',
    about: 'Styling written straight into the markup.',
    code: `<button class="rounded-xl bg-black px-5 py-3
  font-semibold text-white
  hover:bg-neutral-700 active:scale-95">
  Save
</button>`,
  },
  {
    name: 'Bootstrap',
    group: 'Front end',
    about: 'A ready-made grid and components for quick builds.',
    code: `<div class="row g-3">
  <div class="col-md-8">Orders</div>
  <div class="col-md-4">Summary</div>
</div>`,
  },
  {
    name: 'Excel',
    group: 'Data',
    about: 'Formulas, lookups and quick answers from raw data.',
    code: `=SUMIFS(Sales[Total],
  Sales[Region], "North",
  Sales[Month], A2)`,
  },
  {
    name: 'SQL',
    group: 'Data',
    about: 'Joins, aggregations and subqueries over ERP data.',
    used: ['Workforce and timesheet analytics'],
    code: `SELECT e.name, SUM(t.hours) AS hours
FROM timesheets t
JOIN employees e ON e.id = t.employee_id
GROUP BY e.name
HAVING SUM(t.hours) > 45;`,
  },
  {
    name: 'Bruno',
    group: 'Tools',
    about: 'Trying and checking APIs before anything depends on them.',
    code: `post {
  url: {{host}}/consents
  body: json
}

tests {
  test("consent is stored", function () {
    expect(res.getStatus()).to.equal(201);
  });
}`,
  },
  {
    name: 'Git',
    group: 'Tools',
    about: 'Version control, with GitHub for reviews and Vercel for deploys.',
    code: `git switch -c consent-widget
git add src/widget
git commit -m "Remember the visitor's choice"
git push -u origin consent-widget`,
  },
]
