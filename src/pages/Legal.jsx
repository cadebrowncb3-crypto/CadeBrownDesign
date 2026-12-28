import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { site } from '../data/site';

const UPDATED = 'December 2026';

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

/** Plain-language privacy notice. Keep it in step with what the site really does. */
function Privacy() {
  return (
    <>
      <h1 id="legal-title">Privacy</h1>
      <p className="label">Last updated {UPDATED}</p>

      <h2>The short version</h2>
      <p>
        This is a portfolio. It has no accounts, no forms, no ads, no analytics and no tracking,
        and it sets no cookies. I don’t sell or share anyone’s information.
      </p>

      <h2>What the site stores on your device</h2>
      <p>
        One small note in your browser’s session storage (<code>cb-intro-seen</code>) remembers
        that the opening animation has already played, so it doesn’t repeat on every page. It
        holds no personal information, is never sent anywhere, and is deleted when you close the
        tab. Nothing else is stored, and all fonts and images load from this site, not from
        third parties.
      </p>

      <h2>Hosting</h2>
      <p>
        The site is hosted by Netlify. Like any web host, Netlify’s servers handle technical
        details such as your IP address, browser type and the pages requested, in order to deliver
        the site and keep it secure. See{' '}
        <a href="https://www.netlify.com/privacy/" target="_blank" rel="noreferrer">
          Netlify’s privacy policy
        </a>
        .
      </p>

      <h2>If you contact me</h2>
      <p>
        If you email or call me, I receive what you choose to send, such as your name, email
        address or phone number and your message. I use it only to reply to you and keep it only
        as long as our conversation needs it. I won’t add you to a mailing list or pass your
        details on.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask me what I hold about you, or ask me to correct or delete it, at any time by
        writing to {mail}. This site is not aimed at children under 13.
      </p>

      <h2>Changes</h2>
      <p>If the site starts collecting anything new, this page will be updated first.</p>
    </>
  );
}

/** Terms of use for viewing the portfolio. */
function Terms() {
  return (
    <>
      <h1 id="legal-title">Terms</h1>
      <p className="label">Last updated {UPDATED}</p>

      <h2>Using this site</h2>
      <p>
        You’re welcome to browse and share links to this portfolio. By using it you agree to these
        terms.
      </p>

      <h2>The work shown here</h2>
      <p>
        Unless noted otherwise, the design work, text and images on this site are © {site.name}.
        Please don’t copy, reuse or redistribute them without written permission.
      </p>
      <p>
        Some projects were made for clients, employers or courses. Rights in that work may belong to
        them, and it appears here only to show my role in it. Names, logos and trademarks of other
        people and organisations belong to their owners and don’t imply endorsement.
      </p>

      <h2>No guarantees</h2>
      <p>
        The site is provided as it is. I try to keep it accurate and available but can’t promise it
        always will be.
      </p>

      <h2>Questions or concerns</h2>
      <p>
        If you believe something here uses your work or likeness without permission, write to{' '}
        {mail} and I’ll look into it promptly. See also the <Link to="/privacy">privacy notice</Link>.
      </p>
    </>
  );
}

export default function Legal({ page }) {
  return (
    <main id="main" className="page legal" aria-labelledby="legal-title">
      <article className="legal__body">{page === 'terms' ? <Terms /> : <Privacy />}</article>
      <Footer section={page === 'terms' ? 'Terms' : 'Privacy'} />
    </main>
  );
}
