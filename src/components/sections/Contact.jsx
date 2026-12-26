import { useLanguage } from '../../context/languages.js'
import { getExternalLinkProps } from '../../utils/links.js'
import ContactForm from '../ui/ContactForm.jsx'
import Section from '../ui/Section.jsx'
import styles from './Contact.module.css'

/** Contact — прямые контакты и форма обратной связи. */
function Contact() {
  const { contact, profile, socialLinks } = useLanguage().content
  // Ссылки без адреса (сейчас LinkedIn) не показываем
  const links = socialLinks.filter((link) => link.url)

  return (
    <Section id="contact" title={contact.title}>
      <div className={styles.layout}>
        <div className={styles.info}>
          <p className={styles.intro}>{contact.intro}</p>

          <dl className={styles.list}>
            {links.map(({ type, label, url }) => (
              <div key={type}>
                <dt>{label}</dt>
                <dd>
                  <a href={url} {...getExternalLinkProps(url)}>
                    {/* Показываем адрес без «mailto:» и «https://» */}
                    {url.replace(/^(mailto:|https?:\/\/(www\.)?)/, '')}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>{contact.info.location}</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>{contact.info.workFormat}</dt>
              <dd>{profile.workFormat}</dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </Section>
  )
}

export default Contact
