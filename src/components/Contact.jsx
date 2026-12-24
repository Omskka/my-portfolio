import { useState } from 'react'

function Contact() {
    const [status, setStatus] = useState({ type: '', message: '' })
    const [isSending, setIsSending] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setIsSending(true)
        setStatus({ type: '', message: '' })

        const form = event.currentTarget
        const formData = new FormData(form)
        const payload = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message'),
        }

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'The message could not be sent.')
            }

            form.reset()
            setStatus({ type: 'success', message: 'Message sent successfully.' })
        } catch (error) {
            setStatus({ type: 'error', message: error.message })
        } finally {
            setIsSending(false)
        }
    }

    return (
        <section className="contact" id="contact">
            <div className="contact-inner">

                <div className="contact-text">
                    <h2>Contact</h2>
                    <p>Feel free to reach out</p>

                </div>

                <div className="window" data-title="message.exe">
                    <form className="window-form" onSubmit={handleSubmit}>
                        <div className="field">
                            <label htmlFor="cname">Your name</label>
                            <input id="cname" name="name" type="text" placeholder="Jane Doe" required maxLength="100" />
                        </div>
                        <div className="field">
                            <label htmlFor="cmail">Your email</label>
                            <input id="cmail" name="email" type="email" placeholder="jane@example.com" required maxLength="254" />
                        </div>
                        <div className="field">
                            <label htmlFor="cmsg">Message</label>
                            <textarea id="cmsg" name="message" rows="6" placeholder="Tell me about your idea…" required maxLength="5000" />
                        </div>
                        <button type="submit" className="pill-button pill-button--accent" disabled={isSending}>
                            {isSending ? 'Sending…' : 'Send message'}
                        </button>
                        {status.message && (
                            <p className={`form-status form-status--${status.type}`} role="status">
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>

            </div>
        </section>
    )
}

export default Contact