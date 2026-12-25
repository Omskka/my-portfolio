import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from './auth'
import { TINTS, useAdminData } from './store'
import './admin.css'

const VIEWS = [
    ['dashboard', 'Dashboard'],
    ['projects', 'Projects'],
    ['content', 'Text & links'],
    ['messages', 'Messages'],
    ['settings', 'Settings'],
]

const ACCENTS = ['#E8452C', '#1F7A5C', '#C9A227', '#D6336C']

function greeting() {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
}

function formatDate(value) {
    return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

/* ---------- small building blocks ---------- */

function Win({ title, children }) {
    return (
        <section className="adm-win" data-title={title}>
            <div className="adm-wb">{children}</div>
        </section>
    )
}

function Field({ id, label, multiline, ...props }) {
    return (
        <div className="adm-field">
            <label htmlFor={id}>{label}</label>
            {multiline ? <textarea id={id} rows={4} {...props} /> : <input id={id} type="text" {...props} />}
        </div>
    )
}

function Toggle({ on, onChange, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={label}
            className={`adm-tog ${on ? 'on' : 'off'}`}
            onClick={() => onChange(!on)}
        >
            <i />
        </button>
    )
}

/* ---------- windows ---------- */

function ProjectsWindow({ projects, onChange }) {
    const [editingId, setEditingId] = useState(null)
    const [form, setForm] = useState(null)

    function startEdit(project) {
        setEditingId(project.id)
        setForm({ ...project, tagsText: project.tags.join(', ') })
    }

    function saveEdit() {
        const { tagsText, ...rest } = form
        const tags = tagsText.split(',').map((t) => t.trim()).filter(Boolean)
        onChange(projects.map((p) => (p.id === editingId ? { ...rest, tags } : p)))
        setEditingId(null)
    }

    function addProject() {
        const project = {
            id: Date.now(), name: 'New project', description: '', tags: [],
            year: String(new Date().getFullYear()), link: '', live: false,
            tint: TINTS[projects.length % TINTS.length],
        }
        onChange([...projects, project])
        startEdit(project)
    }

    function move(index, direction) {
        const next = [...projects]
        const target = index + direction
        if (target < 0 || target >= next.length) return
        ;[next[index], next[target]] = [next[target], next[index]]
        onChange(next)
    }

    function remove(id) {
        if (window.confirm('Delete this project?')) onChange(projects.filter((p) => p.id !== id))
    }

    const toggleLive = (id) => onChange(projects.map((p) => (p.id === id ? { ...p, live: !p.live } : p)))
    const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value })

    return (
        <Win title="projects.exe">
            {projects.length === 0 && <p className="adm-meta">No projects yet.</p>}
            {projects.map((p, i) =>
                editingId === p.id ? (
                    <div className="adm-edit" key={p.id}>
                        <Field id={`pn-${p.id}`} label="Name" value={form.name} onChange={setField('name')} />
                        <Field id={`pd-${p.id}`} label="One-line description" value={form.description} onChange={setField('description')} />
                        <Field id={`pt-${p.id}`} label="Tags (comma separated)" value={form.tagsText} onChange={setField('tagsText')} />
                        <div className="adm-two">
                            <Field id={`py-${p.id}`} label="Year" value={form.year} onChange={setField('year')} />
                            <Field id={`pl-${p.id}`} label="Link" value={form.link} onChange={setField('link')} placeholder="https://" />
                        </div>
                        <div className="adm-actions">
                            <button className="adm-btn adm-btn--dark" onClick={saveEdit}>Save</button>
                            <button className="adm-btn" onClick={() => setEditingId(null)}>Cancel</button>
                            <button className="adm-btn" onClick={() => remove(p.id)}>Delete</button>
                        </div>
                    </div>
                ) : (
                    <div className="adm-row" key={p.id}>
                        <span className="adm-thumb" style={{ background: p.tint }} />
                        <div className="adm-grow">
                            <div className="adm-serif adm-title">{p.name}</div>
                            <div className="adm-meta">{[...p.tags, p.year].filter(Boolean).join(' · ')}</div>
                        </div>
                        <button className={`adm-pill ${p.live ? 'live' : 'hidden'}`} onClick={() => toggleLive(p.id)} aria-label={`${p.name} is ${p.live ? 'live' : 'hidden'}. Click to change.`}>
                            {p.live ? 'Live' : 'Hidden'}
                        </button>
                        <button className="adm-btn adm-icon" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
                        <button className="adm-btn adm-icon" onClick={() => move(i, 1)} disabled={i === projects.length - 1} aria-label="Move down">↓</button>
                        <button className="adm-btn" onClick={() => startEdit(p)}>Edit</button>
                    </div>
                )
            )}
            <div className="adm-actions">
                <button className="adm-btn adm-btn--dark" onClick={addProject}>+ New project</button>
            </div>
        </Win>
    )
}

function MessagesWindow({ messages, setMessages }) {
    const [openId, setOpenId] = useState(null)

    function toggle(id) {
        setOpenId(openId === id ? null : id)
        setMessages(messages.map((m) => (m.id === id ? { ...m, read: true } : m)))
    }

    return (
        <Win title="messages.exe">
            {messages.length === 0 && <p className="adm-meta">Inbox is empty.</p>}
            {messages.map((m) => (
                <div className="adm-msg" key={m.id}>
                    <button className="adm-row adm-rowbtn" onClick={() => toggle(m.id)} aria-expanded={openId === m.id}>
                        <span className={`adm-dot ${m.read ? 'read' : ''}`} />
                        <div className="adm-grow">
                            <div className={m.read ? '' : 'adm-bold'}>{m.name}</div>
                            {openId !== m.id && <div className="adm-meta adm-clip">{m.text}</div>}
                        </div>
                        <span className="adm-lbl adm-meta">{formatDate(m.date)}</span>
                    </button>
                    {openId === m.id && (
                        <div className="adm-open">
                            <p>{m.text}</p>
                            <div className="adm-actions">
                                <a className="adm-btn adm-btn--dark" href={`mailto:${m.email}`}>Reply</a>
                                <button className="adm-btn" onClick={() => setMessages(messages.filter((x) => x.id !== m.id))}>Delete</button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
            {messages.some((m) => !m.read) && (
                <div className="adm-actions">
                    <button className="adm-btn" onClick={() => setMessages(messages.map((m) => ({ ...m, read: true })))}>Mark all read</button>
                </div>
            )}
        </Win>
    )
}

function ContentWindow({ content, onChange, onDiscard }) {
    const set = (key) => (e) => onChange({ ...content, [key]: e.target.value })
    return (
        <Win title="quick_edit.exe">
            <Field id="headline" label="Hero headline" value={content.headline} onChange={set('headline')} />
            <Field id="about" label="About paragraph" multiline value={content.about} onChange={set('about')} />
            <Field id="instagram" label="Instagram URL" value={content.instagram} onChange={set('instagram')} placeholder="https://instagram.com/…" />
            <Field id="github" label="GitHub URL" value={content.github} onChange={set('github')} placeholder="https://github.com/…" />
            <Field id="linkedin" label="LinkedIn URL" value={content.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/…" />
            <p className="adm-meta">Changes save to your draft as you type. Press “Publish changes” to make them live.</p>
            <div className="adm-actions">
                <button className="adm-btn" onClick={onDiscard}>Discard all drafts</button>
            </div>
        </Win>
    )
}

function SettingsWindow({ settings, onChange, published, onReset }) {
    const set = (key) => (value) => onChange({ ...settings, [key]: value })

    function handleCv(e) {
        const file = e.target.files[0]
        if (file) onChange({ ...settings, cvName: file.name, cvUpdated: new Date().toISOString().slice(0, 10) })
    }

    function exportJson() {
        const blob = new Blob([JSON.stringify(published, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'site-data.json'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <Win title="site_settings.exe">
            <div className="adm-row"><span className="adm-grow">Show “Open for work” sticker</span><Toggle label="Open for work sticker" on={settings.stickerOn} onChange={set('stickerOn')} /></div>
            <div className="adm-row"><span className="adm-grow">Show contact form</span><Toggle label="Contact form" on={settings.contactOn} onChange={set('contactOn')} /></div>
            <div className="adm-row"><span className="adm-grow">Maintenance mode</span><Toggle label="Maintenance mode" on={settings.maintenance} onChange={set('maintenance')} /></div>
            <div className="adm-row">
                <div className="adm-grow">
                    <div>{settings.cvName}</div>
                    <div className="adm-meta">updated {formatDate(settings.cvUpdated)}</div>
                </div>
                <label className="adm-btn">
                    Replace
                    <input type="file" accept="application/pdf" onChange={handleCv} hidden />
                </label>
            </div>
            <p className="adm-meta">The browser can’t upload the PDF itself. Put the file in <code>public/</code> and commit it. This only records the name and date.</p>
            <div className="adm-row">
                <span className="adm-grow">Accent colour</span>
                <span className="adm-swatches">
                    {ACCENTS.map((c) => (
                        <button key={c} className={`adm-swatch ${settings.accent === c ? 'on' : ''}`} style={{ background: c }} onClick={() => set('accent')(c)} aria-label={`Accent ${c}`} />
                    ))}
                </span>
            </div>
            <div className="adm-actions">
                <button className="adm-btn" onClick={exportJson}>Export published data</button>
                <button className="adm-btn" onClick={() => window.confirm('Reset everything to the demo data?') && onReset()}>Reset demo data</button>
            </div>
        </Win>
    )
}

/* ---------- page ---------- */

function Admin() {
    const [view, setView] = useState('dashboard')
    const { draft, published, messages, update, setMessages, publish, discard, reset, changes } = useAdminData()
    const navigate = useNavigate()
    const unread = messages.filter((m) => !m.read).length
    const live = draft.projects.filter((p) => p.live).length

    const windows = {
        projects: <ProjectsWindow key="p" projects={draft.projects} onChange={(v) => update('projects', v)} />,
        messages: <MessagesWindow key="m" messages={messages} setMessages={setMessages} />,
        content: <ContentWindow key="c" content={draft.content} onChange={(v) => update('content', v)} onDiscard={discard} />,
        settings: <SettingsWindow key="s" settings={draft.settings} onChange={(v) => update('settings', v)} published={published} onReset={reset} />,
    }

    async function handleLogout() {
        try {
            await logout()
            navigate('/admin/login')
        } catch (error) {
            console.error('Unable to log out of Firebase.', error)
            window.alert('Unable to log out. Please refresh and try again.')
        }
    }

    return (
        <div className="admin" style={{ '--accent': draft.settings.accent }}>
            <aside className="adm-side">
                <div className="adm-serif adm-brand">Murat<small> /admin</small></div>
                <nav className="adm-nav" aria-label="Admin sections">
                    {VIEWS.map(([id, label]) => (
                        <button key={id} className={view === id ? 'active' : ''} onClick={() => setView(id)} aria-current={view === id ? 'page' : undefined}>
                            {label}
                            {id === 'messages' && unread > 0 && <span className="adm-badge">{unread}</span>}
                        </button>
                    ))}
                </nav>
                <div className="adm-side-bottom">
                    <Link to="/">View site</Link>
                    <button onClick={handleLogout}>Log out</button>
                </div>
            </aside>

            <main className="adm-main">
                <div className="adm-head">
                    <div>
                        <h1 className="adm-serif adm-h1">{greeting()}, <em>Murat.</em></h1>
                        <p className="adm-meta">{changes === 0 ? 'Everything is published' : `${changes} section${changes > 1 ? 's' : ''} not published yet`}</p>
                    </div>
                    <button className="adm-btn adm-btn--accent" onClick={publish} disabled={changes === 0}>Publish changes</button>
                </div>

                {view === 'dashboard' ? (
                    <>
                        <div className="adm-stats">
                            <div className="adm-stat"><p className="adm-lbl adm-meta">Projects live</p><p className="adm-serif adm-num">{live}</p></div>
                            <div className="adm-stat"><p className="adm-lbl adm-meta">New messages</p><p className="adm-serif adm-num">{unread}</p></div>
                            <div className="adm-stat"><p className="adm-lbl adm-meta">Unpublished</p><p className="adm-serif adm-num">{changes}</p></div>
                            <div className="adm-stat"><p className="adm-lbl adm-meta">CV updated</p><p className="adm-serif adm-num">{formatDate(draft.settings.cvUpdated)}</p></div>
                        </div>
                        <div className="adm-grid">
                            {windows.projects}
                            {windows.messages}
                            {windows.content}
                            {windows.settings}
                        </div>
                    </>
                ) : (
                    <div className="adm-single">{windows[view]}</div>
                )}
            </main>
        </div>
    )
}

export default Admin
