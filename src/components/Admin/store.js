import { useEffect, useState } from 'react'

// Everything is saved in THIS browser's localStorage until you connect a real backend.
// "draft" is what you edit in /admin, "published" is what the public site should read.

const KEY = 'portfolio-admin-v1'
export const TINTS = ['#C9CEFF', '#F8C4B8', '#F7E3A1', '#D9D3C3']

const draft = {
    projects: [
        { id: 1, name: 'Project One', description: 'One line about it.', tags: ['React', 'UI'], year: '2026', link: '', live: true, tint: TINTS[0] },
        { id: 2, name: 'Project Two', description: 'One line about it.', tags: ['Branding', 'Web'], year: '2026', link: '', live: true, tint: TINTS[1] },
        { id: 3, name: 'Project Three', description: 'One line about it.', tags: ['Data'], year: '2025', link: '', live: false, tint: TINTS[2] },
    ],
    content: {
        headline: "Hi, I'm Murat. Take a look around.",
        about: 'Master’s student in Konstanz. I make things for fun and sometimes for class. A few of them are below.',
        instagram: '',
        github: '',
        linkedin: '',
    },
    settings: {
        stickerOn: true,
        contactOn: true,
        maintenance: false,
        accent: '#E8452C',
        cvName: 'resume.pdf',
        cvUpdated: '2026-12-20',
    },
}

const seed = {
    draft,
    published: draft,
    messages: [
        { id: 1, name: 'Jane Doe', email: 'jane@example.com', text: 'Hi Murat, loved your site! Are you free for a quick chat about a project next month?', date: '2026-12-25T09:30:00', read: false },
        { id: 2, name: 'Recruiter, [Company]', email: 'jobs@example.com', text: 'We have an internship that might fit your profile. Could you send your CV?', date: '2026-12-24T15:10:00', read: false },
        { id: 3, name: 'A classmate', email: 'friend@example.com', text: 'Quick question about the project from class.', date: '2026-12-19T11:00:00', read: true },
    ],
}

function read() {
    try {
        const raw = localStorage.getItem(KEY)
        if (raw) return JSON.parse(raw)
    } catch { /* ignore broken storage */ }
    return structuredClone(seed)
}

// Use this on the public site (Work, Hero, ...) to show what you published.
export function getPublished() {
    return read().published
}

export function useAdminData() {
    const [state, setState] = useState(read)

    useEffect(() => {
        try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
    }, [state])

    const update = (section, value) =>
        setState((s) => ({ ...s, draft: { ...s.draft, [section]: value } }))
    const setMessages = (messages) => setState((s) => ({ ...s, messages }))
    const publish = () => setState((s) => ({ ...s, published: s.draft }))
    const discard = () => setState((s) => ({ ...s, draft: s.published }))
    const reset = () => setState(structuredClone(seed))

    const changes = ['projects', 'content', 'settings'].filter(
        (k) => JSON.stringify(state.draft[k]) !== JSON.stringify(state.published[k])
    ).length

    return { draft: state.draft, published: state.published, messages: state.messages, update, setMessages, publish, discard, reset, changes }
}
